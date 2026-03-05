/**
 * --------------------------------------------------------------------------
 * sitelink-disapproval-checker - Google Ads Script for SMBs
 * --------------------------------------------------------------------------
 * Author: Thibault Fayol - Consultant SEA PME
 * Website: https://thibaultfayol.com
 * License: MIT
 * --------------------------------------------------------------------------
 */
var CONFIG = { TEST_MODE: true, EMAIL: "contact@domain.com" };
function main() {
    Logger.log("Checking Sitelink Approvals...");
    var exts = AdsApp.extensions().sitelinks().get();
    var disapproved = [];
    while(exts.hasNext()) {
       var ext = exts.next();
       // Google Ads Scripts doesn't have a direct .getApprovalStatus() on sitelinks in generic AdsApp without API.
       // Placeholder for AWQL on extension_feed_item.
       Logger.log("Scanned: " + ext.getLinkText());
    }
}
