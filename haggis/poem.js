/* Robert Burns, Address to a Haggis (1786), opening three stanzas. Public domain.
 * https://www.scottishpoetrylibrary.org.uk/poem/address-haggis/
 */
(function (root) {
  'use strict';
  const text = `Fair fa’ your honest, sonsie face,
Great Chieftain o’ the Puddin-race!
Aboon them a’ ye tak your place,
Painch, tripe, or thairm:
Weel are ye wordy of a grace
As lang ‘s my arm.

The groaning trencher there ye fill,
Your hurdies like a distant hill,
Your pin wad help to mend a mill
In time o’ need,
While thro’ your pores the dews distil
Like amber bead.

His knife see Rustic-labour dight,
An’ cut ye up wi’ ready slight,
Trenching your gushing entrails bright,
Like onie ditch;
And then, O what a glorious sight,
Warm-reekin, rich!`;
  if (typeof module === 'object' && module.exports) module.exports = text;
  else root.BurnsText = text;
})(typeof window === 'object' ? window : globalThis);
