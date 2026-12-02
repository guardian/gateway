import { getNextWelcomeFlowPage } from '../lib/welcome';

describe('getNextWelcomeFlowPage', () => {
	it('uses fromURI for Feast', () => {
		expect(
			getNextWelcomeFlowPage({
				appName: 'Feast',
				fromURI: '/oauth2/v1/authorize',
				returnUrl: '/home',
				queryParams: { returnUrl: 'http://example.com' },
			}),
		).toBe('/oauth2/v1/authorize');
	});

	it('sends geolocated Guardian users to newsletters instead of fromURI', () => {
		expect(
			getNextWelcomeFlowPage({
				appName: 'Guardian',
				fromURI: '/oauth2/v1/authorize',
				geolocation: 'GB',
				returnUrl: 'http://example.com',
				queryParams: { returnUrl: 'http://example.com' },
			}),
		).toBe('/welcome/newsletters?returnUrl=http%3A%2F%2Fexample.com');
	});

	it('uses returnUrl for Guardian users without a geolocation', () => {
		expect(
			getNextWelcomeFlowPage({
				appName: 'Guardian',
				fromURI: '/oauth2/v1/authorize',
				returnUrl: 'http://example.com',
				queryParams: { returnUrl: 'http://example.com' },
			}),
		).toBe('http://example.com');
	});
});
