import React, { useState } from 'react';
import { css } from '@emotion/react';
import {
	palette,
	remSpace,
	textSans12,
	textSans17,
} from '@guardian/source/foundations';
import { NewsLetter, NewslettersWithImages } from '@/shared/model/Newsletter';
import { Divider } from '@guardian/source-development-kitchen/react-components';
import { OnboardingCard } from './OnboardingCard';
import {
	Button,
	SvgPlusOnRound,
	SvgTickRound,
} from '@guardian/source/react-components';
import { OnboardingSection } from './OnboardingSection';
import { logger } from '../lib/clientSideLogger';
import { SATURDAY_EDITION_SMALL_SQUARE_IMAGE } from '../assets/newsletters';
import { NEWSLETTER_IMAGES } from '../models/Newsletter';
import { RoundOnboardingImage } from './OnboardingImage';
import { OnboardingButton } from './OnboardingButton';
import { getTheme } from '../styles/Theme';

const NEWSLETTERS: NewsLetter[] = [
	{
		frequency: 'Every weekday',
		name: 'Morning Mail',
		description:
			'Start your day with our Australian curated news roundup, straight to your inbox',
		nameId: 'morning-mail',
		id: '4148',
	},
	{
		frequency: 'Every weekday',
		name: 'Afternoon Update',
		description:
			'Finish your day with Antoun Issa’s three-minute snapshot of Australia’s main news',
		nameId: 'afternoon-update',
		id: '6023',
	},
	{
		frequency: 'Every weekend',
		name: 'Saved for Later',
		description:
			'Catch up every Saturday morning on the fun stuff with Guardian Australia’s culture and lifestyle rundown.',
		nameId: 'saved-for-later',
		id: '6003',
	},
	{
		frequency: 'Fortnightly',
		name: 'The Crunch',
		description:
			'Our data journalists showcase the most important visualisations from the Guardian and around the web',
		nameId: 'the-crunch',
		id: '6034',
	},
];

const labelStyles = css`
	${textSans12};
	display: flex;
	flex-direction: column;
	margin: 0;
	color: var(--color-alert-info);
`;

const onboardingCardContainerStyles = css`
	display: grid;
	gap: ${remSpace[2]};
`;

const dividerStylesOverrides = css`
	margin-top: 0px;
	background-color: var(--color-divider);
	margin: 0;
	width: 100%;
`;

const guardianSansText = css`
	${textSans17};
	display: flex;
	align-items: center;
	color: var(--color-text);
`;

const exploreMoreButtonStyles = css`
	color: var(--color-onboarding-newsletter-modal-button-text);
	border: var(--color-onboarding-newsletter-modal-button-border);
	background: var(--color-onboarding-newsletter-modal-button-background);
`;
interface OnboardingNewsletterSignUpButtonProps {
	newsletter: NewsLetter;
}

const OnboardingNewsletterSignUpButton = ({
	newsletter,
}: OnboardingNewsletterSignUpButtonProps) => {
	const [hasSignedUp, setHasSignedUp] = useState(false);

	const handleSignUp = () => {
		// Make request here.
		logger.info(`User signed up to ${newsletter.name}`);
		setHasSignedUp(true);
	};

	return !hasSignedUp ? (
		<>
			<OnboardingButton
				onClick={handleSignUp}
				webIcon={SvgPlusOnRound({ size: 'small' })}
				mobileIcon={SvgPlusOnRound({ size: 'xsmall' })}
				text="Sign Up"
			/>
		</>
	) : (
		<span css={guardianSansText}>
			<SvgTickRound size="small" theme={{ fill: palette.success[400] }} />
			You&apos;re signed up!
		</span>
	);
};

const getNewsletterImage = (newsletterId: NewslettersWithImages) => {
	return NEWSLETTER_IMAGES[newsletterId] ?? SATURDAY_EDITION_SMALL_SQUARE_IMAGE;
};

export const OnboardingNewsletters = () => {
	return (
		<OnboardingSection
			header="Explore more newsletters"
			subHeader="Sign up to our newsletters and get exclusive Guardian journalism straight to your inbox."
		>
			{getTheme('onboarding')}
			<Divider
				cssOverrides={dividerStylesOverrides}
				size="full"
				spaceAbove="tight"
			/>
			<p css={labelStyles}>
				Newsletters may contain info about charities, online ads, and content
				funded by outside parties. For more information click here for our
				privacy policy.
			</p>
			<div css={onboardingCardContainerStyles}>
				{NEWSLETTERS.map((newsletter) => (
					<OnboardingCard
						key={newsletter.id}
						title={newsletter.name}
						description={newsletter.description}
						backgroundColour="#F3F7FF"
						cta={<OnboardingNewsletterSignUpButton newsletter={newsletter} />}
						image={
							<RoundOnboardingImage
								path={getNewsletterImage(
									newsletter.id as NewslettersWithImages,
								)}
								alt={`${newsletter.name} newsletter`}
							/>
						}
					/>
				))}
			</div>

			<Button
				priority="tertiary"
				type="button"
				cssOverrides={exploreMoreButtonStyles}
			>
				Browse more newsletters
			</Button>
		</OnboardingSection>
	);
};
