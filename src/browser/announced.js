import { Assertion } from 'chai';
import { chai } from '@open-wc/testing';
if (!globalThis.d2lAnnouncedMessages) {
	globalThis.d2lAnnouncedMessages = new Set();
}

/* eslint-disable no-invalid-this, prefer-arrow-callback */
chai.Assertion.overwriteMethod('announced', function() {
	return function() {
		const obj = this._obj;
		new Assertion(obj).to.be.a('string');
		this.assert(
			globalThis.d2lAnnouncedMessages?.has(obj),
			`Expected '${obj}' to be announced`,
			`Expected '${obj}' not to be announced`
		);
	};
});
/* eslint-enable */

export function clearAnnouncedMessages() {
	globalThis.d2lAnnouncedMessages.clear();
}
