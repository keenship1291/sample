'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { useScroll, motion } from 'framer-motion';

interface ProductScrollProps {
    imageFolder: string;
    totalFrames?: number;
}

export default function ProductScroll({
    imageFolder,
    totalFrames = 120
}: ProductScrollProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadProgress, setLoadProgress] = useState(0);
    const [isMobile, setIsMobile] = useState(false);
    const frameRef = useRef<number>(0);
    const rafRef = useRef<number | null>(null);
    const targetFrameRef = useRef<number>(0);

    // Detect mobile/touch device
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    // Preload all images
    useEffect(() => {
        const loadImages = async () => {
            const imagePromises: Promise<HTMLImageElement>[] = [];

            for (let i = 1; i <= totalFrames; i++) {
                const frameNum = i.toString().padStart(3, '0');
                const promise = new Promise<HTMLImageElement>((resolve, reject) => {
                    const img = new Image();
                    img.onload = () => {
                        setLoadProgress((prev) => prev + (1 / totalFrames) * 100);
                        resolve(img);
                    };
                    img.onerror = reject;
                    img.src = `${imageFolder}/ezgif-frame-${frameNum}.jpg`;
                });
                imagePromises.push(promise);
            }

            try {
                const loadedImages = await Promise.all(imagePromises);
                setImages(loadedImages);
                setIsLoading(false);
            } catch (error) {
                console.error('Failed to load images:', error);
                setIsLoading(false);
            }
        };

        loadImages();
    }, [imageFolder, totalFrames]);

    // Draw frame on canvas
    const drawFrame = useCallback((frameIndex: number) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');

        if (!canvas || !ctx || images.length === 0) return;

        const img = images[frameIndex];
        if (!img) return;

        // Set canvas size to match viewport
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();

        if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            ctx.scale(dpr, dpr);
        }

        // Clear canvas
        ctx.clearRect(0, 0, rect.width, rect.height);

        // First, draw a blurred/scaled background to fill the entire canvas
        const bgAspect = img.width / img.height;
        const canvasAspect = rect.width / rect.height;

        let bgWidth: number, bgHeight: number, bgX: number, bgY: number;

        // Cover-fit for background (fills entire canvas)
        if (bgAspect > canvasAspect) {
            bgHeight = rect.height;
            bgWidth = rect.height * bgAspect;
            bgX = (rect.width - bgWidth) / 2;
            bgY = 0;
        } else {
            bgWidth = rect.width;
            bgHeight = rect.width / bgAspect;
            bgX = 0;
            bgY = (rect.height - bgHeight) / 2;
        }

        // Apply blur and draw background
        ctx.filter = 'blur(30px) brightness(0.6)';
        ctx.drawImage(img, bgX - 20, bgY - 20, bgWidth + 40, bgHeight + 40);
        ctx.filter = 'none';

        // Calculate CONTAIN-fit dimensions for main image
        const imgAspect = img.width / img.height;

        let drawWidth: number, drawHeight: number, drawX: number, drawY: number;

        if (imgAspect > canvasAspect) {
            drawWidth = rect.width;
            drawHeight = rect.width / imgAspect;
            drawX = 0;
            drawY = (rect.height - drawHeight) / 2;
        } else {
            drawHeight = rect.height;
            drawWidth = rect.height * imgAspect;
            drawX = (rect.width - drawWidth) / 2;
            drawY = 0;
        }

        // Draw main sharp image on top
        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    }, [images]);

    // Smooth animation loop for cursor-based control
    useEffect(() => {
        if (images.length === 0 || isMobile) return;

        let animationId: number;

        const animate = () => {
            const currentFrame = frameRef.current;
            const targetFrame = targetFrameRef.current;

            // Smooth sub-pixel interpolation (0.12 = balanced smooth + fast)
            const diff = targetFrame - currentFrame;
            const newFrame = currentFrame + diff * 0.12;

            // Use sub-pixel precision for smoother visual
            const displayFrame = Math.min(Math.max(Math.round(newFrame), 0), images.length - 1);

            // Update reference with sub-pixel value for smooth continuation
            frameRef.current = newFrame;

            // Only redraw if display frame changed
            if (displayFrame !== Math.round(currentFrame)) {
                drawFrame(displayFrame);
            }

            animationId = requestAnimationFrame(animate);
        };

        animationId = requestAnimationFrame(animate);

        return () => {
            if (animationId) cancelAnimationFrame(animationId);
        };
    }, [images, isMobile, drawFrame]);

    // Mouse/cursor movement handler for desktop
    useEffect(() => {
        if (images.length === 0 || isMobile) return;

        const handleMouseMove = (e: MouseEvent) => {
            const container = containerRef.current;
            if (!container) return;

            const rect = container.getBoundingClientRect();

            // Check if mouse is within the container area
            if (e.clientY < rect.top || e.clientY > rect.bottom) return;

            // Calculate progress based on vertical mouse position within container
            const relativeY = e.clientY - rect.top;
            const progress = Math.min(Math.max(relativeY / rect.height, 0), 1);

            // Map to frame index
            targetFrameRef.current = Math.floor(progress * (images.length - 1));
        };

        window.addEventListener('mousemove', handleMouseMove);

        // Draw first frame
        drawFrame(0);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, [images, isMobile, drawFrame]);

    // Scroll-based animation for mobile / touch devices
    useEffect(() => {
        if (images.length === 0 || !isMobile) return;

        const unsubscribe = scrollYProgress.on('change', (progress) => {
            const frameIndex = Math.min(
                Math.floor(progress * (images.length - 1)),
                images.length - 1
            );

            if (frameIndex !== frameRef.current) {
                frameRef.current = frameIndex;

                if (rafRef.current) {
                    cancelAnimationFrame(rafRef.current);
                }

                rafRef.current = requestAnimationFrame(() => {
                    drawFrame(frameIndex);
                });
            }
        });

        // Draw first frame
        drawFrame(0);

        return () => {
            unsubscribe();
            if (rafRef.current) {
                cancelAnimationFrame(rafRef.current);
            }
        };
    }, [images, scrollYProgress, drawFrame, isMobile]);

    // Handle resize
    useEffect(() => {
        const handleResize = () => {
            if (images.length > 0) {
                drawFrame(frameRef.current);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [images, drawFrame]);

    // Shorter scroll distance for faster mobile scrolling
    const scrollHeight = isMobile ? 'h-[200vh]' : 'h-[150vh]';

    return (
        <div ref={containerRef} className={`${scrollHeight} relative`}>
            {/* Sticky Canvas Container */}
            <div className="sticky top-0 left-0 w-screen h-screen flex items-center justify-center overflow-hidden">
                {/* Loading State */}
                {isLoading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 flex flex-col items-center justify-center bg-black z-20"
                    >
                        <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-gradient-to-r from-amber-400 to-amber-600 rounded-full"
                                initial={{ width: 0 }}
                                animate={{ width: `${loadProgress}%` }}
                                transition={{ duration: 0.3 }}
                            />
                        </div>
                        <p className="text-white/60 text-sm mt-4">
                            Loading experience... {Math.round(loadProgress)}%
                        </p>
                    </motion.div>
                )}

                {/* Instruction hint */}
                {!isLoading && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 text-center"
                    >
                        <p className="text-white/50 text-sm">
                            {isMobile ? 'Scroll to explore' : 'Move cursor up/down to explore'}
                        </p>
                    </motion.div>
                )}

                {/* Canvas */}
                <canvas
                    ref={canvasRef}
                    className={`w-full h-full transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'
                        }`}
                />
            </div>
        </div>
    );
}
