"use client"

import React from 'react'
import Link from 'next/link'
import { useTransitionRouter } from 'next-view-transitions'

const Nav = () => {
    const router = useTransitionRouter()

    function slideInOut () {
        // Animate the old view (leaving)
        document.documentElement.animate([
            {
                opacity: 1,
                transform: 'translateY(0)',
            },
            {
                opacity: 0.2,
                transform: 'translateY(-35%)',
            }
        ], {
            duration: 1500,
            easing: "cubic-bezier(0.87, 0, 0.13, 1)",
            fill: 'forwards',
            pseudoElement: "::view-transition-old(root)",
        });

        // Animate the new view (entering)
        document.documentElement.animate([
            {
                clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
            },
            {
                clipPath: "polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)",
            }
        ], {
            duration: 1500,
            easing: "cubic-bezier(0.87, 0, 0.13, 1)",
            fill: 'forwards',
            pseudoElement: "::view-transition-new(root)",
        });
    }

    // Helper to handle navigation with transition
    const handleNav = (href: string) => (e: React.MouseEvent) => {
        e.preventDefault();
        router.push(href, {
            onTransitionReady: slideInOut, 
        });
    };

    return (
        <nav className="nav fixed top-0 left-0 w-screen p-[1.75em] flex items-center justify-between">
            <div className="logo">
                <div className="Link">
                    <Link
                        href="/"
                        className="uppercase font-mono text-[12px] font-[600]"
                        onClick={handleNav('/')}
                        scroll={false}
                        prefetch={false}
                        // scroll={false} disables scroll reset, which is often desired with transitions
                    >
                        reframe/ui
                    </Link>
                </div>
            </div>
            <div className="links flex gap-[2em]">
                <div className="link">
                    <Link
                        href="/projects"
                        className="uppercase font-mono text-[12px] font-[600]"
                        onClick={handleNav('/projects')}
                        scroll={false}
                        prefetch={false}
                    >
                        Projects
                    </Link>
                </div>
                <div className="link">
                    <Link
                        href="/info"
                        className="uppercase font-mono text-[12px] font-[600]"
                        onClick={handleNav('/info')}
                        scroll={false}
                        prefetch={false}
                    >
                        Info
                    </Link>
                </div>
            </div>
        </nav>
    )
}

export default Nav
