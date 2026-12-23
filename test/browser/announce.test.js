import { expect } from '../../src/browser/index.js';

describe('announced', () => {
	it('fails if not announced', async () => {
		await expect('test').to.not.be.announced();
	});

	it('passes if announced', async () => {
		globalThis.d2lAnnouncedMessages = new Set(['test']);
		await expect('test').to.be.announced();
	});
});
