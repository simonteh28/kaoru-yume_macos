import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const FONT_WEIGHTS = {
    subtitle: { min: 100, max: 600, default: 100 },
    title: { min: 400, max: 900, default: 400 }
}

const setupTextHover = (container, type, factor = 1000) => {
    if (!container) return;

    const letters = container.querySelectorAll('span');
    const { min, max, default: base } = FONT_WEIGHTS[type];

    const animateLetter = (letter, weight, duration = 0.25) => {
        return gsap.to(letter, {
            duration,
            ease: 'power2.out',
            fontVariationSettings: `'wght' ${weight}`
        })
    }

    const handleMouseMove = (e) => {

        // Get mouse position
        const { left } = container.getBoundingClientRect();
        const mouseX = e.clientX - left;

        letters.forEach((letter) => {
            const { left: l, width: w } = letter.getBoundingClientRect();
            const distance = Math.abs(mouseX - (l - left + w / 2));
            const intensity = Math.exp(-(distance ** 2) / factor);

            animateLetter(letter, min + (max - min) * intensity);
        })
    }
    const handleMouseLeave = () =>
        letters.forEach((letter) => animateLetter(letter, base, 0.3));

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
    }
}

const renderText = (text, className, baseWeight = 400) => {
    return [...text].map((char, i) => (
        <span
            key={i}
            className={className}
            style={{
                fontVariationSettings: `'wght' ${baseWeight}`
            }}>
            {char == " " ? "\u00A0" : char}
        </span>
    ))
}

const Welcome = () => {
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);

    useGSAP(() => {
        const titleCleanup = setupTextHover(titleRef.current, 'title');
        const subtitleCleanup = setupTextHover(subtitleRef.current, 'subtitle', 4000);

        return () => {
            titleCleanup();
            subtitleCleanup();
        }
    }, [])

    return (
        <section id="welcome">
            <p ref={subtitleRef}>
                {renderText('Hey, my name is Simon. Welcome to', 'text-2xl font-noto', 100)}
            </p>
            <h1 ref={titleRef} className="mt-7">
                {renderText("KaoruYume「香る夢」", 'text-4xl italic font-noto')}
            </h1>

            <div className="small-screen">
                <p>This is build for desktop/tabled screens only.</p>
            </div>
        </section>
    )
}

export default Welcome;