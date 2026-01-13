"use client";

import { setBooleanFeatureFlagResolver } from "@atlaskit/platform-feature-flags";

// Atlaskit components probe feature gates (e.g., shape theme). Provide a
// resolver so the client is considered initialized; default all gates to false.
setBooleanFeatureFlagResolver(() => false);
