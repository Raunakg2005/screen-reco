'use client';

import Link from 'next/link';
import { Video, Camera, Download, WifiOff, Zap, Shield } from 'lucide-react';

export default function Home() {
    return (
        <main className="min-h-screen relative overflow-hidden">
            {/* Floating Particles */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="floating-particle"></div>
                <div className="floating-particle"></div>
                <div className="floating-particle"></div>
                <div className="floating-particle"></div>
                <div className="floating-particle"></div>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse-glow" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] gradient-mesh rounded-full blur-3xl opacity-30" />

            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 relative z-10">
                <div className="text-center animate-fade-in">
                    {/* Premium Badges */}
                    <div className="inline-flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-6 md:mb-8">
                        <span className="premium-badge text-xs md:text-sm">✨ 100% FREE</span>
                        <span className="premium-badge text-xs md:text-sm" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}>OFFLINE</span>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4 mb-4 md:mb-6 px-4">
                        <div className="relative flex-shrink-0">
                            <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse-glow" />
                            <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-full blur-2xl animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
                            <Video className="w-12 md:w-14 lg:w-16 h-12 md:h-14 lg:h-16 text-accent relative z-10 drop-shadow-lg" strokeWidth={2.5} />
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black gradient-text drop-shadow-sm">
                            Screen Recorder
                        </h1>
                    </div>

                    <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-accent/90 mb-3 md:mb-4 font-bold tracking-tight px-4">
                        Professional screen & camera recording
                    </p>

                    <p className="text-base sm:text-lg md:text-xl text-accent/60 mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed px-4">
                        Record your screen, add camera overlay, and download instantly. Perfect for hackathon pitches, tutorials, and demos.
                        <span className="font-bold text-primary"> Works 100% offline!</span>
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6 md:mb-8 px-4">
                        <Link
                            href="/recorder"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 md:gap-3 btn-primary px-10 md:px-12 py-5 md:py-6 rounded-2xl text-lg md:text-xl font-black shadow-2xl group"
                        >
                            <Video className="w-6 md:w-7 lg:w-8 h-6 md:h-7 lg:h-8 group-hover:scale-110 transition-transform" strokeWidth={2.5} />
                            Start Recording
                        </Link>
                    </div>

                    <p className="text-xs md:text-sm text-accent/50 font-bold uppercase tracking-wider px-4">
                        ✨ No signup • No limits • Completely free • Privacy First ✨
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-16 md:mt-24">
                    <div className="glass-strong rounded-2xl p-6 md:p-8 animate-slide-up feature-card">
                        <div className="bg-gradient-to-br from-primary/20 to-primary/10 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-4 md:mb-6 shadow-lg">
                            <Video className="w-7 h-7 md:w-8 md:h-8 text-accent" strokeWidth={2.5} />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 text-foreground">Screen Recording</h3>
                        <p className="text-sm md:text-base text-accent/70 leading-relaxed">
                            Record your entire screen, specific window, or browser tab with crystal-clear quality.
                        </p>
                    </div>

                    <div className="glass-strong rounded-2xl p-6 md:p-8 animate-slide-up feature-card" style={{ animationDelay: '0.1s' }}>
                        <div className="bg-gradient-to-br from-secondary/20 to-secondary/10 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-4 md:mb-6 shadow-lg">
                            <Camera className="w-7 h-7 md:w-8 md:h-8 text-accent" strokeWidth={2.5} />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 text-foreground">Camera Overlay</h3>
                        <p className="text-sm md:text-base text-accent/70 leading-relaxed">
                            Toggle your webcam on/off with automatic picture-in-picture positioning for a personal touch.
                        </p>
                    </div>

                    <div className="glass-strong rounded-2xl p-6 md:p-8 animate-slide-up feature-card" style={{ animationDelay: '0.2s' }}>
                        <div className="bg-gradient-to-br from-accent/20 to-accent/10 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-4 md:mb-6 shadow-lg">
                            <Download className="w-7 h-7 md:w-8 md:h-8 text-accent" strokeWidth={2.5} />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 text-foreground">Instant Download</h3>
                        <p className="text-sm md:text-base text-accent/70 leading-relaxed">
                            Download your recording as a high-quality WebM video file immediately after stopping.
                        </p>
                    </div>

                    <div className="glass-strong rounded-2xl p-6 md:p-8 animate-slide-up feature-card" style={{ animationDelay: '0.3s' }}>
                        <div className="bg-gradient-to-br from-primary/20 to-primary/10 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-4 md:mb-6 shadow-lg">
                            <WifiOff className="w-7 h-7 md:w-8 md:h-8 text-accent" strokeWidth={2.5} />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 text-foreground">100% Offline</h3>
                        <p className="text-sm md:text-base text-accent/70 leading-relaxed">
                            Works completely offline after first load. No internet connection needed for recording.
                        </p>
                    </div>

                    <div className="glass-strong rounded-2xl p-6 md:p-8 animate-slide-up feature-card" style={{ animationDelay: '0.4s' }}>
                        <div className="bg-gradient-to-br from-secondary/20 to-secondary/10 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-4 md:mb-6 shadow-lg">
                            <Shield className="w-7 h-7 md:w-8 md:h-8 text-accent" strokeWidth={2.5} />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 text-foreground">Privacy First</h3>
                        <p className="text-sm md:text-base text-accent/70 leading-relaxed">
                            All recording happens locally in your browser. Nothing is uploaded to any server.
                        </p>
                    </div>

                    <div className="glass-strong rounded-2xl p-6 md:p-8 animate-slide-up feature-card" style={{ animationDelay: '0.5s' }}>
                        <div className="bg-gradient-to-br from-accent/20 to-accent/10 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-4 md:mb-6 shadow-lg">
                            <Zap className="w-7 h-7 md:w-8 md:h-8 text-accent" strokeWidth={2.5} />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 text-foreground">Quick & Easy</h3>
                        <p className="text-sm md:text-base text-accent/70 leading-relaxed">
                            Intuitive interface with simple start/pause/stop controls. No complicated setup required.
                        </p>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="glass-strong rounded-2xl md:rounded-3xl p-8 md:p-12 lg:p-16 text-center mt-16 md:mt-24 feature-card relative overflow-hidden">
                    {/* Background decoration */}
                    <div className="absolute inset-0 gradient-mesh opacity-20" />

                    <div className="relative z-10">
                        <div className="inline-block mb-4 md:mb-6">
                            <span className="premium-badge text-sm md:text-base px-4 md:px-6 py-1.5 md:py-2">🚀 READY TO SHINE?</span>
                        </div>

                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black mb-4 md:mb-6 gradient-text px-4">
                            Ready to record your pitch?
                        </h2>
                        <p className="text-lg sm:text-xl md:text-2xl text-accent/70 mb-8 md:mb-10 font-bold px-4">
                            Start recording your hackathon presentation now!
                        </p>
                        <Link
                            href="/recorder"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 md:gap-3 btn-primary px-10 md:px-12 lg:px-14 py-4 md:py-5 lg:py-6 rounded-2xl text-lg md:text-xl lg:text-2xl font-black shadow-2xl group"
                        >
                            <Video className="w-6 md:w-7 lg:w-8 h-6 md:h-7 lg:h-8 group-hover:scale-110 transition-transform" strokeWidth={2.5} />
                            Go to Recorder
                        </Link>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="text-center py-8 md:py-12 text-accent/60 font-medium relative z-10 px-4">
                <p className="text-xs md:text-sm">✨ Built with Next.js • Works 100% Offline • Free Forever ✨</p>
            </div>
        </main>
    );
}
