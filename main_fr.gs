/**
 * --------------------------------------------------------------------------
 * Sitelink Disapproval Checker — Script Google Ads
 * --------------------------------------------------------------------------
 * Analyse les assets sitelink pour detecter les refus de politique ou
 * examens en cours via GAQL. Envoie une alerte email.
 *
 * Auteur:  Thibault Fayol — Thibault Fayol Consulting
 * Site:    https://thibaultfayol.com
 * Licence: MIT
 * --------------------------------------------------------------------------
 */

var CONFIG = {
  TEST_MODE: true,
  EMAIL: 'vous@exemple.com'
};

function main() {
  try {
    Logger.log('=== Sitelink Disapproval Checker ===');

    var query =
      'SELECT asset.name, ' +
      'asset.sitelink_asset.description1, ' +
      'asset.sitelink_asset.description2, ' +
      'asset.sitelink_asset.link_text, ' +
      'asset.policy_summary.approval_status, ' +
      'asset.policy_summary.review_status ' +
      'FROM asset ' +
      'WHERE asset.type = "SITELINK" ' +
      'AND asset.policy_summary.approval_status != "APPROVED"';

    var rows = AdsApp.search(query);
    var issues = [];

    while (rows.hasNext()) {
      var row = rows.next();
      var s = {
        name: row.asset.name || '(sans nom)',
        linkText: row.asset.sitelinkAsset.linkText,
        description1: row.asset.sitelinkAsset.description1 || '',
        description2: row.asset.sitelinkAsset.description2 || '',
        approvalStatus: row.asset.policySummary.approvalStatus,
        reviewStatus: row.asset.policySummary.reviewStatus
      };
      Logger.log('Probleme : "' + s.linkText + '" — ' + s.approvalStatus + ' / ' + s.reviewStatus);
      issues.push(s);
    }

    Logger.log('Total sitelinks avec problemes : ' + issues.length);

    if (issues.length > 0) {
      sendAlert_(issues);
    } else {
      Logger.log('Tous les sitelinks sont approuves.');
    }

  } catch (e) {
    Logger.log('ERREUR : ' + e.message);
    MailApp.sendEmail(CONFIG.EMAIL, 'Sitelink Checker — Erreur', e.message);
  }
}

function sendAlert_(issues) {
  var subject = (CONFIG.TEST_MODE ? '[TEST] ' : '') +
    'Alerte Sitelinks — ' + issues.length + ' sitelink(s) refuses/en attente';

  var body = 'Rapport de Refus Sitelinks\n==========================\n\n';
  body += issues.length + ' sitelink(s) necessitent une action :\n\n';

  for (var i = 0; i < issues.length; i++) {
    var s = issues[i];
    body += (i + 1) + '. "' + s.linkText + '"\n';
    body += '   Approbation : ' + s.approvalStatus + '\n';
    body += '   Examen :      ' + s.reviewStatus + '\n';
    body += '   Desc 1 :      ' + s.description1 + '\n';
    body += '   Desc 2 :      ' + s.description2 + '\n\n';
  }

  body += 'Action : verifiez les sitelinks refuses dans Google Ads.\n';
  MailApp.sendEmail(CONFIG.EMAIL, subject, body);
}
