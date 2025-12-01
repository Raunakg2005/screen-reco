'use client';

import { useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { Video, Camera, Circle, Square, Pause, Play, Download, Home, CameraOff, Sparkles } from 'lucide-react';

export default function Recorder() {
    const [isRecording, setIsRecording] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
    const [showCamera, setShowCamera] = useState(false);
    const [useMicrophone, setUseMicrophone] = useState(true);
    const [recordingTime, setRecordingTime] = useState(0);

    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);
    const screenStreamRef = useRef<MediaStream | null>(null);
    const cameraStreamRef = useRef<MediaStream | null>(null);
    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationFrameRef = useRef<number | null>(null);
    const videoPreviewRef = useRef<HTMLVideoElement>(null);

    // Start recording
    const startRecording = useCallback(async () => {
        try {
            const screenStream = await navigator.mediaDevices.getDisplayMedia({
                video: { width: 1920, height: 1080 },
                audio: true
            });

            screenStreamRef.current = screenStream;
            let streamToRecord = screenStream;

            if (showCamera) {
                try {
                    const cameraStream = await navigator.mediaDevices.getUserMedia({
                        video: { width: 640, height: 480 },
                        audio: false
                    });
                    cameraStreamRef.current = cameraStream;

                    const canvas = document.createElement('canvas');
                    canvas.width = 1920;
                    canvas.height = 1080;
                    const ctx = canvas.getContext('2d');

                    if (!ctx) throw new Error('Canvas context not available');

                    const screenVideo = document.createElement('video');
                    screenVideo.srcObject = screenStream;
                    screenVideo.play();

                    const cameraVideo = document.createElement('video');
                    cameraVideo.srcObject = cameraStream;
                    cameraVideo.play();

                    const drawFrame = () => {
                        ctx.drawImage(screenVideo, 0, 0, canvas.width, canvas.height);

                        const camWidth = 320;
                        const camHeight = 240;
                        const padding = 20;
                        const x = canvas.width - camWidth - padding;
                        const y = canvas.height - camHeight - padding;

                        ctx.strokeStyle = '#c9a57b';
                        ctx.lineWidth = 4;
                        ctx.strokeRect(x - 2, y - 2, camWidth + 4, camHeight + 4);

                        ctx.drawImage(cameraVideo, x, y, camWidth, camHeight);

                        animationFrameRef.current = requestAnimationFrame(drawFrame);
                    };

                    drawFrame();

                    const canvasStream = canvas.captureStream(30);
                    const audioTracks = screenStream.getAudioTracks();
                    audioTracks.forEach(track => canvasStream.addTrack(track));

                    streamToRecord = canvasStream;

                    if (videoPreviewRef.current) {
                        videoPreviewRef.current.srcObject = cameraStream;
                    }

                } catch (err) {
                    console.warn('Camera access denied', err);
                    alert('Camera access denied. Recording screen only.');
                }
            }

            // Add microphone audio if enabled
            let finalStream = streamToRecord;
            if (useMicrophone) {
                try {
                    const micStream = await navigator.mediaDevices.getUserMedia({
                        audio: true,
                        video: false
                    });

                    // Create a new stream with both screen video and mixed audio
                    const audioContext = new AudioContext();
                    const screenAudioTracks = streamToRecord.getAudioTracks();
                    const micAudioTrack = micStream.getAudioTracks()[0];

                    // If we have both screen audio and mic, mix them
                    if (screenAudioTracks.length > 0 && micAudioTrack) {
                        const destination = audioContext.createMediaStreamDestination();

                        // Add screen audio
                        const screenSource = audioContext.createMediaStreamSource(new MediaStream(screenAudioTracks));
                        screenSource.connect(destination);

                        // Add mic audio
                        const micSource = audioContext.createMediaStreamSource(micStream);
                        micSource.connect(destination);

                        // Create final stream with video + mixed audio
                        const videoTracks = streamToRecord.getVideoTracks();
                        finalStream = new MediaStream([
                            ...videoTracks,
                            ...destination.stream.getAudioTracks()
                        ]);
                    } else if (micAudioTrack) {
                        // Only mic audio available
                        const videoTracks = streamToRecord.getVideoTracks();
                        finalStream = new MediaStream([
                            ...videoTracks,
                            micAudioTrack
                        ]);
                    }
                } catch (err) {
                    console.warn('Microphone access denied', err);
                    alert('Microphone access denied. Recording without voice narration.');
                }
            }

            chunksRef.current = [];
            const mediaRecorder = new MediaRecorder(finalStream, {
                mimeType: 'video/webm;codecs=vp9',
                videoBitsPerSecond: 2500000
            });

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    chunksRef.current.push(event.data);
                }
            };

            mediaRecorder.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: 'video/webm' });
                setRecordedBlob(blob);

                screenStreamRef.current?.getTracks().forEach(track => track.stop());
                cameraStreamRef.current?.getTracks().forEach(track => track.stop());

                if (animationFrameRef.current) {
                    cancelAnimationFrame(animationFrameRef.current);
                }

                if (timerRef.current) {
                    clearInterval(timerRef.current);
                }
            };

            mediaRecorderRef.current = mediaRecorder;
            mediaRecorder.start();
            setIsRecording(true);
            setRecordedBlob(null);
            setRecordingTime(0);

            timerRef.current = setInterval(() => {
                setRecordingTime(prev => prev + 1);
            }, 1000);

        } catch (error) {
            console.error('Error starting recording:', error);
            alert('Failed to start recording. Please make sure you grant screen sharing permission.');
        }
    }, [showCamera]);

    const togglePause = useCallback(() => {
        if (!mediaRecorderRef.current) return;

        if (isPaused) {
            mediaRecorderRef.current.resume();
            setIsPaused(false);
            timerRef.current = setInterval(() => {
                setRecordingTime(prev => prev + 1);
            }, 1000);
        } else {
            mediaRecorderRef.current.pause();
            setIsPaused(true);
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        }
    }, [isPaused]);

    const stopRecording = useCallback(() => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            setIsPaused(false);
        }
    }, [isRecording]);

    const downloadVideo = useCallback(() => {
        if (!recordedBlob) return;

        const url = URL.createObjectURL(recordedBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `recording-${Date.now()}.webm`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }, [recordedBlob]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <main className="min-h-screen p-4 md:p-8 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-10 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse-glow" />
            <div className="absolute bottom-10 left-10 w-80 h-80 bg-secondary/5 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Header */}
                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg animate-pulse-glow" />
                            <Video className="w-10 h-10 text-accent relative z-10" strokeWidth={2.5} />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black gradient-text">Screen Recorder</h1>
                    </div>
                    <Link
                        href="/"
                        className="btn-outline px-5 py-2.5 rounded-xl flex items-center gap-2 font-semibold"
                    >
                        <Home className="w-5 h-5" />
                        Home
                    </Link>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Recording Area */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Status Display */}
                        <div className="glass-strong rounded-2xl p-12 text-center min-h-[450px] flex flex-col items-center justify-center relative overflow-hidden">
                            {/* Background pattern */}
                            <div className="absolute inset-0 opacity-5">
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
                                    <Circle className="w-32 h-32 absolute top-10 left-10 text-primary" />
                                    <Circle className="w-48 h-48 absolute bottom-10 right-10 text-secondary" />
                                </div>
                            </div>

                            {!isRecording && !recordedBlob && (
                                <div className="animate-fade-in relative z-10">
                                    <div className="relative mb-8">
                                        <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-full blur-2xl animate-pulse-glow" />
                                        <div className="bg-gradient-to-br from-primary/20 to-secondary/20 w-32 h-32 rounded-full flex items-center justify-center relative z-10 border-4 border-primary/30">
                                            <Circle className="w-16 h-16 text-accent" strokeWidth={3} />
                                        </div>
                                    </div>
                                    <h2 className="text-3xl font-bold mb-3 text-foreground">Ready to Record</h2>
                                    <p className="text-accent/70 text-lg">
                                        Click "Start Recording" to begin capturing your screen
                                    </p>
                                </div>
                            )}

                            {isRecording && (
                                <div className="recording-pulse relative z-10">
                                    <div className="relative mb-8">
                                        <div className="absolute inset-0 bg-red-500/30 rounded-full blur-2xl pulse-ring" />
                                        <div className="status-icon bg-red-500/20 w-32 h-32 rounded-full flex items-center justify-center relative z-10 border-4 border-red-500">
                                            <Circle className="w-16 h-16 text-red-500 fill-current" strokeWidth={0} />
                                        </div>
                                    </div>
                                    <h2 className="text-5xl font-black mb-4 text-red-600 tabular-nums">
                                        {formatTime(recordingTime)}
                                    </h2>
                                    <p className="text-xl text-accent/70 font-semibold">
                                        {isPaused ? '⏸ Paused' : '⏺ Recording...'}
                                    </p>
                                </div>
                            )}

                            {recordedBlob && !isRecording && (
                                <div className="animate-fade-in relative z-10">
                                    <div className="relative mb-8">
                                        <div className="absolute inset-0 bg-green-500/30 rounded-full blur-2xl animate-pulse-glow" />
                                        <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 w-32 h-32 rounded-full flex items-center justify-center relative z-10 border-4 border-green-500/50">
                                            <Sparkles className="w-16 h-16 text-green-700" strokeWidth={2.5} />
                                        </div>
                                    </div>
                                    <h2 className="text-3xl font-bold mb-3 text-green-700">Recording Complete!</h2>
                                    <p className="text-accent/70 text-lg mb-4">
                                        Your video is ready to download
                                    </p>
                                    <p className="text-sm text-accent/60 font-mono">
                                        📦 Size: {(recordedBlob.size / 1024 / 1024).toFixed(2)} MB
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Controls */}
                        <div className="glass-strong rounded-2xl p-8">
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <Video className="w-6 h-6 text-accent" strokeWidth={2.5} />
                                Recording Controls
                            </h3>

                            <div className="flex flex-wrap gap-4">
                                {!isRecording && !recordedBlob && (
                                    <button
                                        onClick={startRecording}
                                        className="btn-primary px-10 py-4 rounded-xl font-bold flex items-center gap-3 text-lg shadow-2xl"
                                    >
                                        <Circle className="w-6 h-6" strokeWidth={2.5} />
                                        Start Recording
                                    </button>
                                )}

                                {isRecording && (
                                    <>
                                        <button
                                            onClick={togglePause}
                                            className="btn-primary px-10 py-4 rounded-xl font-bold flex items-center gap-3 text-lg shadow-xl"
                                        >
                                            {isPaused ? (
                                                <>
                                                    <Play className="w-6 h-6" strokeWidth={2.5} />
                                                    Resume
                                                </>
                                            ) : (
                                                <>
                                                    <Pause className="w-6 h-6" strokeWidth={2.5} />
                                                    Pause
                                                </>
                                            )}
                                        </button>
                                        <button
                                            onClick={stopRecording}
                                            className="btn-danger px-10 py-4 rounded-xl font-bold flex items-center gap-3 text-lg shadow-xl"
                                        >
                                            <Square className="w-6 h-6" strokeWidth={2.5} />
                                            Stop
                                        </button>
                                    </>
                                )}

                                {recordedBlob && !isRecording && (
                                    <>
                                        <button
                                            onClick={downloadVideo}
                                            className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-10 py-4 rounded-xl font-bold flex items-center gap-3 transition-all shadow-2xl text-lg"
                                            style={{ boxShadow: '0 8px 28px rgba(34, 197, 94, 0.4)' }}
                                        >
                                            <Download className="w-6 h-6" strokeWidth={2.5} />
                                            Download Video
                                        </button>
                                        <button
                                            onClick={() => setRecordedBlob(null)}
                                            className="btn-outline px-10 py-4 rounded-xl font-bold text-lg"
                                        >
                                            New Recording
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Settings Panel */}
                    <div className="space-y-6">
                        {/* Camera Toggle */}
                        <div className="glass-strong rounded-2xl p-6 feature-card">
                            <h3 className="text-lg font-bold mb-5 flex items-center gap-2">
                                <Camera className="w-6 h-6 text-accent" strokeWidth={2.5} />
                                Camera
                            </h3>

                            <button
                                onClick={() => setShowCamera(!showCamera)}
                                disabled={isRecording}
                                className={`w-full px-5 py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all text-lg ${showCamera
                                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    } ${isRecording ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {showCamera ? (
                                    <>
                                        <Camera className="w-6 h-6" strokeWidth={2.5} />
                                        Camera On
                                    </>
                                ) : (
                                    <>
                                        <CameraOff className="w-6 h-6" strokeWidth={2.5} />
                                        Camera Off
                                    </>
                                )}
                            </button>

                            {isRecording && (
                                <p className="text-xs text-accent/60 mt-3 text-center font-medium">
                                    🔒 Cannot change during recording
                                </p>
                            )}
                        </div>

                        {/* Microphone Toggle */}
                        <div className="glass-strong rounded-2xl p-6 feature-card">
                            <h3 className="text-lg font-bold mb-5 flex items-center gap-2">
                                <Sparkles className="w-6 h-6 text-accent" strokeWidth={2.5} />
                                🎤 Microphone
                            </h3>

                            <button
                                onClick={() => setUseMicrophone(!useMicrophone)}
                                disabled={isRecording}
                                className={`w-full px-5 py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all text-lg ${useMicrophone
                                        ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    } ${isRecording ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                <Sparkles className="w-6 h-6" strokeWidth={2.5} />
                                {useMicrophone ? '🎤 Mic ON' : '🔇 Mic OFF'}
                            </button>

                            {isRecording && (
                                <p className="text-xs text-accent/60 mt-3 text-center font-medium">
                                    🔒 Cannot change during recording
                                </p>
                            )}

                            <p className="text-xs text-accent/60 mt-3 text-center font-medium">
                                {useMicrophone ? '✅ Your voice will be recorded!' : '⚠️ No voice will be recorded'}
                            </p>
                        </div>

                        {/* Tips */}
                        <div className="glass-strong rounded-2xl p-6 feature-card">
                            <h3 className="text-lg font-bold mb-5 flex items-center gap-2">
                                <Sparkles className="w-6 h-6 text-accent" strokeWidth={2.5} />
                                Pro Tips
                            </h3>
                            <ul className="space-y-3 text-sm text-accent/70 leading-relaxed">
                                <li className="flex items-start gap-2">
                                    <span className="text-primary font-bold mt-0.5">•</span>
                                    <span><strong className="text-accent font-semibold">IMPORTANT:</strong> Check "Share system audio" or "Share tab audio" in the browser dialog to record audio!</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary font-bold mt-0.5">•</span>
                                    <span>Select "This Tab" to record browser window with tab audio</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary font-bold mt-0.5">•</span>
                                    <span>Enable camera for picture-in-picture overlay</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary font-bold mt-0.5">•</span>
                                    <span>Camera won't show during recording but will appear in final video (bottom-right)</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary font-bold mt-0.5">•</span>
                                    <span>Video saves as WebM format</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary font-bold mt-0.5">•</span>
                                    <span className="font-semibold text-accent">Works 100% offline!</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
