import {
	Hide,
	Link,
	LinkButton,
	SvgDownload,
} from '@guardian/source/react-components';
import { css } from '@emotion/react';
import {
	APPLE_STORE,
	FEAST_QR_CODE,
	GOOGLE_PLAY,
	GUARDIAN_QR_CODE,
} from '@/client/assets/decorative';
import { detectDevice } from '@/client/lib/getDeviceType';
import {
	neutral,
	remSpace,
	textSansBold12,
} from '@guardian/source/foundations';
import { AppName } from '@/shared/lib/appNameUtils';

interface DownloadAppCtaProps {
	appName: Extract<AppName, 'Guardian' | 'Feast'>;
}

interface QrCodeProps {
	appName: Extract<AppName, 'Guardian' | 'Feast'>;
}

interface DownloadButtonProps {
	appName: Extract<AppName, 'Guardian' | 'Feast'>;
}

const GUARDIAN_APP_LINK = 'https://guardian.go.link/home?adj_t=23c4pq34';
const FEAST_APP_LINK = 'https://guardian-feast.go.link/home?adj_t=23zc21c3';

const styles = css`
	display: grid;
	grid-template-columns: 2fr 3fr;
	grid-template-areas:
		'apple_store_button qr_code'
		'google_play_button qr_code';
	gap: 8px;
`;

const qrCodeImageStyles = css`
	margin: 0;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	width: max-content;

	${textSansBold12};
	gap: ${remSpace[1]};
`;

const qrCodeStyles = css`
	grid-area: qr_code;
	position: relative;

	padding-left: ${remSpace[6]};

	&::before {
		content: '';
		position: absolute;
		left: 0;
		top: 50%;
		transform: translateY(-50%);
		height: 90px;
		border-left: 1px solid ${neutral[73]};
	}
`;

const appleStoreButtonStyles = css`
	grid-area: apple_store_button;
	display: flex;
	flex-direction: column;
	justify-content: flex-end;
`;

const QRCaption = css`
	color: var(--color-text);
`;
const DownloadButton = ({ appName }: DownloadButtonProps) => {
	return (
		<>
			<Hide from="tablet">
				<LinkButton
					href={appName === 'Guardian' ? GUARDIAN_APP_LINK : FEAST_APP_LINK}
					priority="primary"
					size="xsmall"
					type="button"
					isLoading={false}
					icon={SvgDownload({
						size: 'xsmall',
					})}
				>
					Download
				</LinkButton>
			</Hide>
			<Hide until="tablet">
				<LinkButton
					href={appName === 'Guardian' ? GUARDIAN_APP_LINK : FEAST_APP_LINK}
					priority="primary"
					size="small"
					type="button"
					isLoading={false}
					icon={SvgDownload({
						size: 'small',
					})}
				>
					Download
				</LinkButton>
			</Hide>
		</>
	);
};

const AppleStoreButton = ({ appName }: DownloadButtonProps) => {
	return (
		<div css={appleStoreButtonStyles}>
			<Link href={appName === 'Guardian' ? GUARDIAN_APP_LINK : FEAST_APP_LINK}>
				<img
					css={css`
						width: 120px;
						height: 40px;
					`}
					alt="Apple store button"
					src={APPLE_STORE}
				/>
			</Link>
		</div>
	);
};

const GoogleStoreButton = ({ appName }: DownloadButtonProps) => {
	return (
		<div
			css={css`
				grid-area: google_play_button;
			`}
		>
			<Link href={appName === 'Guardian' ? GUARDIAN_APP_LINK : FEAST_APP_LINK}>
				<img
					css={css`
						width: 120px;
						height: 40px;
					`}
					alt="Google Play button"
					src={GOOGLE_PLAY}
				/>
			</Link>
		</div>
	);
};

const QrCode = ({ appName }: QrCodeProps) => {
	return (
		<div css={qrCodeStyles}>
			<figure className="qr_code" css={qrCodeImageStyles}>
				<img
					css={css`
						width: 74px;
						height: 74px;
						align-self: center;
					`}
					alt={`Scan to get the Guardian ${appName === 'Feast' ? 'Feast' : ''} app`}
					src={appName === 'Guardian' ? GUARDIAN_QR_CODE : FEAST_QR_CODE}
				/>
				<figcaption css={QRCaption}>Scan to get the App</figcaption>
			</figure>
		</div>
	);
};

export const DownloadAppCta = ({ appName }: DownloadAppCtaProps) => {
	const device = detectDevice();

	if (device === 'mobile') {
		return <DownloadButton appName={appName} />;
	}

	return (
		<>
			<Hide from="desktop">
				<DownloadButton appName={appName} />
			</Hide>

			<Hide until="desktop">
				<div css={styles}>
					<AppleStoreButton appName={appName} />
					<GoogleStoreButton appName={appName} />
					<QrCode appName={appName} />
				</div>
			</Hide>
		</>
	);
};
