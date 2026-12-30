import { clearAnnouncedMessages, expect } from '../../src/browser/index.js';

describe('announced', () => {
	it('fails if not announced', async() => {
		expect('test').to.not.be.announced();
	});

	it('passes if announced', async() => {
		globalThis.d2lAnnouncedMessages = new Set(['test']);
		expect('test').to.be.announced();
	});

	it('clears announced messages', async() => {
		globalThis.d2lAnnouncedMessages = new Set(['test']);
		expect('test').to.be.announced();
		clearAnnouncedMessages();
		expect('test').to.not.be.announced();
	});
});
