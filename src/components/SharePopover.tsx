import { useEffect, useRef, useState } from 'react';

import { Button, buttonVariants } from '@/components/ui/button';
import {
	Popover,
	PopoverContent,
	PopoverDescription,
	PopoverHeader,
	PopoverTitle,
	PopoverTrigger,
} from '@/components/ui/popover';

type Props = {
	title: string;
	url: string;
};

export default function SharePopover({ title, url }: Props) {
	const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
	const [announcement, setAnnouncement] = useState('');
	const [useNativeShare, setUseNativeShare] = useState(false);
	const resetTimerRef = useRef<number | undefined>(undefined);
	const lastAnnouncementRef = useRef('');
	const xUrl =
		'https://x.com/intent/post?text=' +
		encodeURIComponent(title) +
		'&url=' +
		encodeURIComponent(url);

	useEffect(() => {
		const mobileViewport = window.matchMedia(
			'(max-width: 767px), (pointer: coarse)',
		);
		setUseNativeShare(
			mobileViewport.matches && typeof navigator.share === 'function',
		);
		return () => {
			if (resetTimerRef.current !== undefined) {
				window.clearTimeout(resetTimerRef.current);
			}
		};
	}, []);

	async function copyLink() {
		if (resetTimerRef.current !== undefined) {
			window.clearTimeout(resetTimerRef.current);
		}
		let status: 'copied' | 'failed' = 'copied';
		try {
			await navigator.clipboard.writeText(url);
		} catch {
			status = 'failed';
		}
		setCopyStatus(status);
		let message = status === 'copied' ? 'Copied' : 'Copy failed';
		if (message === lastAnnouncementRef.current) message += '\u00A0';
		lastAnnouncementRef.current = message;
		setAnnouncement(message);
		resetTimerRef.current = window.setTimeout(() => {
			setCopyStatus('idle');
			setAnnouncement('');
		}, 1800);
	}

	async function shareNatively() {
		try {
			await navigator.share({ title, url });
		} catch (error) {
			if (!(error instanceof DOMException && error.name === 'AbortError')) {
				setUseNativeShare(false);
			}
		}
	}

	if (useNativeShare) {
		return (
			<Button
				className="min-h-11 sm:min-h-8"
				variant="outline"
				type="button"
				onClick={shareNatively}
			>
				Share
			</Button>
		);
	}

	return (
		<Popover>
			<PopoverTrigger
				render={<Button className="min-h-11 sm:min-h-8" variant="outline" />}
			>
				Share
			</PopoverTrigger>
			<PopoverContent
				align="start"
				side="bottom"
				sideOffset={8}
				className="w-[min(18rem,calc(100vw-2rem))]"
			>
				<PopoverHeader>
					<PopoverTitle>Share this article</PopoverTitle>
					<PopoverDescription>{title}</PopoverDescription>
				</PopoverHeader>
				<div className="flex flex-wrap gap-2">
					<Button
						className="min-h-11 sm:min-h-7"
						type="button"
						variant="outline"
						size="sm"
						onClick={copyLink}
					>
						{copyStatus === 'copied'
							? 'Copied'
							: copyStatus === 'failed'
								? 'Copy failed'
								: 'Copy link'}
					</Button>
					<span className="sr-only" role="status" aria-live="polite">
						{announcement}
					</span>
					<a
						data-slot="button"
						className={buttonVariants({
							variant: 'outline',
							size: 'sm',
							className: 'min-h-11 sm:min-h-7',
						})}
						href={xUrl}
						target="_blank"
						rel="noreferrer"
					>
						Post to X
					</a>
				</div>
			</PopoverContent>
		</Popover>
	);
}
