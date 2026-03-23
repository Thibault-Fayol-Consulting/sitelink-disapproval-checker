/**
 * --------------------------------------------------------------------------
 * Sitelink Disapproval Checker — Google Ads Script
 * --------------------------------------------------------------------------
 * Scans all sitelink assets for policy disapprovals or pending reviews
 * using GAQL. Sends an email alert with details.
 *
 * Author:  Thibault Fayol — Thibault Fayol Consulting
 * Website: https://thibaultfayol.com
 * License: MIT
 * --------------------------------------------------------------------------
 */

var CONFIG = {
  TEST_MODE: true,
  EMAIL: 'you@example.com'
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
        name: row.asset.name || '(unnamed)',
        linkText: row.asset.sitelinkAsset.linkText,
        description1: row.asset.sitelinkAsset.description1 || '',
        description2: row.asset.sitelinkAsset.description2 || '',
        approvalStatus: row.asset.policySummary.approvalStatus,
        reviewStatus: row.asset.policySummary.reviewStatus
      };
      Logger.log('Issue: "' + s.linkText + '" — ' + s.approvalStatus + ' / ' + s.reviewStatus);
      issues.push(s);
    }

    Logger.log('Total sitelinks with issues: ' + issues.length);

    if (issues.length > 0) {
      sendAlert_(issues);
    } else {
      Logger.log('All sitelinks are approved.');
    }

  } catch (e) {
    Logger.log('ERROR: ' + e.message);
    MailApp.sendEmail(CONFIG.EMAIL, 'Sitelink Checker — Error', e.message);
  }
}

function sendAlert_(issues) {
  var subject = (CONFIG.TEST_MODE ? '[TEST] ' : '') +
    'Sitelink Alert — ' + issues.length + ' disapproved/pending sitelink(s)';

  var body = 'Sitelink Disapproval Report\n===========================\n\n';
  body += issues.length + ' sitelink(s) require attention:\n\n';

  for (var i = 0; i < issues.length; i++) {
    var s = issues[i];
    body += (i + 1) + '. "' + s.linkText + '"\n';
    body += '   Approval: ' + s.approvalStatus + '\n';
    body += '   Review:   ' + s.reviewStatus + '\n';
    body += '   Desc 1:   ' + s.description1 + '\n';
    body += '   Desc 2:   ' + s.description2 + '\n\n';
  }

  body += 'Action: review and fix disapproved sitelinks in Google Ads.\n';
  MailApp.sendEmail(CONFIG.EMAIL, subject, body);
}
