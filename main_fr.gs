/**
 * --------------------------------------------------------------------------
 * sitelink-disapproval-checker - Google Ads Script for SMBs
 * --------------------------------------------------------------------------
 * Author: Thibault Fayol - Consultant SEA PME
 * Website: https://thibaultfayol.com
 * License: MIT
 * --------------------------------------------------------------------------
 */
var CONFIG = { TEST_MODE: true, EMAIL: "contact@votredomaine.com" };
function main() {
    Logger.log("Vérification de l'approbation des Sitelinks...");
    var exts = AdsApp.extensions().sitelinks().get();
    while(exts.hasNext()) {
       var ext = exts.next();
       Logger.log("Scanné : " + ext.getLinkText());
    }
}
