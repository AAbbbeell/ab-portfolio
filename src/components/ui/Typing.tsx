import React, { useEffect, useRef, useState } from "react";

interface TypingProps {
	words: string[];
	speed?: number;
	pause?: number;
	className?: string;
}

const Typing: React.FC<TypingProps> = ({ words, speed = 100, pause = 1200, className }) => {
	const [displayed, setDisplayed] = useState("");
	const [wordIndex, setWordIndex] = useState(0);
	const [charIndex, setCharIndex] = useState(0);
	const [deleting, setDeleting] = useState(false);
	const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		if (timeoutRef.current) clearTimeout(timeoutRef.current);
		if (!deleting && charIndex < words[wordIndex].length) {
			timeoutRef.current = setTimeout(() => {
				setDisplayed(words[wordIndex].slice(0, charIndex + 1));
				setCharIndex((c) => c + 1);
			}, speed);
		} else if (!deleting && charIndex === words[wordIndex].length) {
			timeoutRef.current = setTimeout(() => setDeleting(true), pause);
		} else if (deleting && charIndex > 0) {
			timeoutRef.current = setTimeout(() => {
				setDisplayed(words[wordIndex].slice(0, charIndex - 1));
				setCharIndex((c) => c - 1);
			}, speed / 2);
		} else if (deleting && charIndex === 0) {
			setDeleting(false);
			setWordIndex((w) => (w + 1) % words.length);
		}
		return () => timeoutRef.current && clearTimeout(timeoutRef.current);
	}, [charIndex, deleting, wordIndex, words, speed, pause]);

	return (
		<span className={className}>
			{displayed}
			<span className="animate-pulse">|</span>
		</span>
	);
};

export default Typing;
