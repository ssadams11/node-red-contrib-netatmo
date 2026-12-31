"use strict";

// ESLint 7 loads v8-compile-cache for a startup side effect. Do not patch
// Module.prototype._compile: that patch cannot load ESM domutils >= 4.
