// Every string the verification page shows, in both languages.
//
// The wording follows the page that ran on the live sites, with three deliberate departures.
// First, there are no accounts any more, so nothing here offers a holder their own download.
// Second, the live page sent people to whichever of the two domains was printed on their
// certificate; both books are answered here, so that instruction is gone. Third, a certificate
// that does not exist and a name that does not match the one on file are now one answer, because
// this page cannot tell them apart by design, and because saying "no such certificate" to somebody
// who simply spelled a name differently would be a wrong answer about a real credential.

export interface VerifyCopy {
  title: string
  subtitle: string
  idLabel: string
  idHint: string
  nameLabel: string
  nameHint: string
  submit: string
  checking: string
  whyName: string
  result: {
    validTitle: string
    validBody: string
    revokedTitle: string
    revokedBody: string
    unconfirmedTitle: string
    unconfirmedBody: string
    malformedTitle: string
    malformedBody: string
    brokenTitle: string
    brokenBody: string
    // An empty name field is not a failed check, and a dropped connection is not
    // an out of date browser. Both used to borrow a message that said otherwise.
    needNameTitle: string
    needNameBody: string
    offlineTitle: string
    offlineBody: string
  }
  fields: {
    recipient: string
    credential: string
    role: string
    event: string
    certificateId: string
    status: string
    statusValid: string
    statusRevoked: string
  }
  credential: Record<string, { kind: string; qualifier: string | null }>
  event: { title: string; dates: string }
  ownerNote: string
  contactCta: string
  otherLanguage: { href: string; label: string }
}

export const verifyCopy: Record<'en' | 'fa', VerifyCopy> = {
  en: {
    title: 'Verify a certificate',
    subtitle: 'Check that a MedAI Summit certificate is genuine.',
    idLabel: 'Certificate ID',
    idHint: 'Scan the QR code on the certificate, or type the ID printed under the recipient name. The MEDAI26- prefix is optional.',
    nameLabel: 'Recipient name',
    nameHint: 'Type the name as it is printed on the certificate. Either the Latin or the Persian spelling works, a title such as Dr. can be left off, and the order of the names does not matter.',
    submit: 'Verify',
    checking: 'Checking',
    whyName: 'The name is needed as well as the ID. This archive is published as plain files with no server behind it, so a record can only be opened by somebody who is holding the certificate. That is what keeps the list of recipients from being published along with it.',
    result: {
      validTitle: 'This certificate is genuine',
      validBody: 'It was issued by MedAI Summit and the details below match our records.',
      revokedTitle: 'This certificate has been revoked',
      revokedBody: 'It was issued by MedAI Summit but is no longer valid. Please contact us if you need to know more.',
      unconfirmedTitle: 'We could not confirm this certificate',
      unconfirmedBody: 'No certificate matches that ID together with that name. Check both against the certificate itself, including how the name is spelled. If they look right and it still will not confirm, contact us and we will look it up by hand.',
      malformedTitle: 'That does not look like a certificate ID',
      malformedBody: 'A certificate ID is MEDAI26- followed by six characters that use only the digits 0 to 9 and the letters A to F. On a speaker certificate it is MEDAI26-S and five more of those. If the ID you have contains any other letter it did not come from our records, so check the ID printed under the QR code.',
      needNameTitle: 'The recipient name is needed too',
      needNameBody:
        'A certificate ID on its own opens nothing here. Type the name printed on the certificate in the second field, then check again.',
      offlineTitle: 'The archive could not be reached',
      offlineBody:
        'The check started but the archive did not answer, which usually means the connection dropped. Try again in a moment. Nothing about this certificate has been decided either way.',
      brokenTitle: 'This check could not run',
      brokenBody: 'Your browser could not complete the check, which needs JavaScript and the Web Crypto API. Try a current browser, or contact us and we will confirm the certificate for you.',
    },
    fields: {
      recipient: 'Awarded to',
      credential: 'Credential',
      role: 'Role',
      event: 'Event',
      certificateId: 'Certificate ID',
      status: 'Status',
      statusValid: 'Valid',
      statusRevoked: 'Revoked',
    },
    credential: {
      participation: { kind: 'Certificate of Participation', qualifier: null },
      appreciation: { kind: 'Certificate of Appreciation', qualifier: 'Distinguished Speaker' },
      contribution: { kind: 'Certificate of Appreciation', qualifier: 'Organising Team Contributor' },
      collaboration: { kind: 'Certificate of Contribution', qualifier: null },
    },
    event: { title: '2nd MedAI Summit', dates: '28 to 30 October 2026' },
    ownerNote: 'Verification confirms that a certificate is genuine. The certificate file itself stays with the person it was awarded to.',
    contactCta: 'Contact us',
    otherLanguage: { href: '/fa/verify', label: 'Persian' },
  },
  fa: {
    title: '\u0627\u0639\u062a\u0628\u0627\u0631\u0633\u0646\u062c\u06cc \u06af\u0648\u0627\u0647\u06cc',
    subtitle:
      '\u0628\u0631\u0631\u0633\u06cc \u06a9\u0646\u06cc\u062f \u06a9\u0647 \u06af\u0648\u0627\u0647\u06cc \u0633\u0627\u0645\u06cc\u062a \u0647\u0648\u0634 \u0645\u0635\u0646\u0648\u0639\u06cc \u062f\u0631 \u0633\u0644\u0627\u0645\u062a \u0645\u0639\u062a\u0628\u0631 \u0627\u0633\u062a.',
    idLabel: '\u0634\u0646\u0627\u0633\u0647\u0654 \u06af\u0648\u0627\u0647\u06cc',
    idHint:
      '\u06a9\u062f QR \u0631\u0648\u06cc \u06af\u0648\u0627\u0647\u06cc \u0631\u0627 \u0627\u0633\u06a9\u0646 \u06a9\u0646\u06cc\u062f \u06cc\u0627 \u0634\u0646\u0627\u0633\u0647\u200c\u0627\u06cc \u0631\u0627 \u06a9\u0647 \u0632\u06cc\u0631 \u0646\u0627\u0645 \u062f\u0627\u0631\u0646\u062f\u0647 \u0686\u0627\u067e \u0634\u062f\u0647 \u0648\u0627\u0631\u062f \u06a9\u0646\u06cc\u062f. \u0646\u0648\u0634\u062a\u0646 \u067e\u06cc\u0634\u0648\u0646\u062f \u2066MEDAI26-\u2069 \u0627\u0644\u0632\u0627\u0645\u06cc \u0646\u06cc\u0633\u062a.',
    nameLabel: '\u0646\u0627\u0645 \u062f\u0627\u0631\u0646\u062f\u0647\u0654 \u06af\u0648\u0627\u0647\u06cc',
    nameHint:
      '\u0646\u0627\u0645 \u0631\u0627 \u0647\u0645\u0627\u0646\u200c\u06af\u0648\u0646\u0647 \u06a9\u0647 \u0631\u0648\u06cc \u06af\u0648\u0627\u0647\u06cc \u0686\u0627\u067e \u0634\u062f\u0647 \u0628\u0646\u0648\u06cc\u0633\u06cc\u062f. \u0646\u0648\u0634\u062a\u0646 \u0628\u0647 \u0641\u0627\u0631\u0633\u06cc \u06cc\u0627 \u0644\u0627\u062a\u06cc\u0646 \u0647\u0631 \u062f\u0648 \u067e\u0630\u06cc\u0631\u0641\u062a\u0647 \u0627\u0633\u062a\u060c \u0622\u0648\u0631\u062f\u0646 \u0639\u0646\u0648\u0627\u0646\u06cc \u0645\u0627\u0646\u0646\u062f \u062f\u06a9\u062a\u0631 \u0644\u0627\u0632\u0645 \u0646\u06cc\u0633\u062a \u0648 \u062a\u0631\u062a\u06cc\u0628 \u0646\u0627\u0645 \u0648 \u0646\u0627\u0645 \u062e\u0627\u0646\u0648\u0627\u062f\u06af\u06cc \u0627\u0647\u0645\u06cc\u062a\u06cc \u0646\u062f\u0627\u0631\u062f.',
    submit: '\u0628\u0631\u0631\u0633\u06cc',
    checking: '\u062f\u0631 \u062d\u0627\u0644 \u0628\u0631\u0631\u0633\u06cc',
    whyName:
      '\u0639\u0644\u0627\u0648\u0647 \u0628\u0631 \u0634\u0646\u0627\u0633\u0647\u060c \u0646\u0627\u0645 \u0647\u0645 \u0644\u0627\u0632\u0645 \u0627\u0633\u062a. \u0627\u06cc\u0646 \u0622\u0631\u0634\u06cc\u0648 \u0641\u0642\u0637 \u0627\u0632 \u0641\u0627\u06cc\u0644\u200c\u0647\u0627\u06cc \u0633\u0627\u062f\u0647 \u0633\u0627\u062e\u062a\u0647 \u0634\u062f\u0647 \u0648 \u0633\u0631\u0648\u0631\u06cc \u067e\u0634\u062a \u0622\u0646 \u0646\u06cc\u0633\u062a\u061b \u067e\u0633 \u0647\u0631 \u0631\u06a9\u0648\u0631\u062f \u0641\u0642\u0637 \u0628\u0627 \u062f\u0627\u0634\u062a\u0646 \u062e\u0648\u062f \u06af\u0648\u0627\u0647\u06cc \u0628\u0627\u0632 \u0645\u06cc\u200c\u0634\u0648\u062f. \u0647\u0645\u06cc\u0646 \u0645\u0627\u0646\u0639 \u0627\u0632 \u0622\u0646 \u0645\u06cc\u200c\u0634\u0648\u062f \u06a9\u0647 \u0641\u0647\u0631\u0633\u062a \u062f\u0627\u0631\u0646\u062f\u06af\u0627\u0646 \u0647\u0645\u0631\u0627\u0647 \u0622\u0646 \u0645\u0646\u062a\u0634\u0631 \u0634\u0648\u062f.',
    result: {
      validTitle: '\u0627\u06cc\u0646 \u06af\u0648\u0627\u0647\u06cc \u0645\u0639\u062a\u0628\u0631 \u0627\u0633\u062a',
      validBody:
        '\u0627\u06cc\u0646 \u06af\u0648\u0627\u0647\u06cc \u0627\u0632 \u0633\u0648\u06cc \u0633\u0627\u0645\u06cc\u062a \u0635\u0627\u062f\u0631 \u0634\u062f\u0647 \u0648 \u0645\u0634\u062e\u0635\u0627\u062a \u0632\u06cc\u0631 \u0628\u0627 \u0633\u0648\u0627\u0628\u0642 \u0645\u0627 \u0645\u0637\u0627\u0628\u0642\u062a \u062f\u0627\u0631\u062f.',
      revokedTitle: '\u0627\u06cc\u0646 \u06af\u0648\u0627\u0647\u06cc \u0628\u0627\u0637\u0644 \u0634\u062f\u0647 \u0627\u0633\u062a',
      revokedBody:
        '\u0627\u06cc\u0646 \u06af\u0648\u0627\u0647\u06cc \u0627\u0632 \u0633\u0648\u06cc \u0633\u0627\u0645\u06cc\u062a \u0635\u0627\u062f\u0631 \u0634\u062f\u0647 \u0628\u0648\u062f\u060c \u0627\u0645\u0627 \u062f\u06cc\u06af\u0631 \u0627\u0639\u062a\u0628\u0627\u0631 \u0646\u062f\u0627\u0631\u062f. \u0627\u06af\u0631 \u0628\u0647 \u0627\u0637\u0644\u0627\u0639\u0627\u062a \u0628\u06cc\u0634\u062a\u0631\u06cc \u0646\u06cc\u0627\u0632 \u062f\u0627\u0631\u06cc\u062f \u0628\u0627 \u0645\u0627 \u062f\u0631 \u062a\u0645\u0627\u0633 \u0628\u0627\u0634\u06cc\u062f.',
      unconfirmedTitle:
        '\u0646\u062a\u0648\u0627\u0646\u0633\u062a\u06cc\u0645 \u0627\u06cc\u0646 \u06af\u0648\u0627\u0647\u06cc \u0631\u0627 \u062a\u0623\u06cc\u06cc\u062f \u06a9\u0646\u06cc\u0645',
      unconfirmedBody:
        '\u0647\u06cc\u0686 \u06af\u0648\u0627\u0647\u06cc\u200c\u0627\u06cc \u0628\u0627 \u0627\u06cc\u0646 \u0634\u0646\u0627\u0633\u0647 \u0648 \u0627\u06cc\u0646 \u0646\u0627\u0645 \u0628\u0647 \u0635\u0648\u0631\u062a \u0647\u0645\u0632\u0645\u0627\u0646 \u067e\u06cc\u062f\u0627 \u0646\u0634\u062f. \u0647\u0631 \u062f\u0648 \u0631\u0627 \u0628\u0627 \u062e\u0648\u062f \u06af\u0648\u0627\u0647\u06cc \u0645\u0642\u0627\u06cc\u0633\u0647 \u06a9\u0646\u06cc\u062f\u060c \u0627\u0632 \u062c\u0645\u0644\u0647 \u0637\u0631\u0632 \u0646\u0648\u0634\u062a\u0646 \u0646\u0627\u0645. \u0627\u06af\u0631 \u062f\u0631\u0633\u062a \u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u0646\u062f \u0648 \u0628\u0627\u0632 \u0647\u0645 \u062a\u0623\u06cc\u06cc\u062f \u0646\u0634\u062f\u060c \u0628\u0627 \u0645\u0627 \u062a\u0645\u0627\u0633 \u0628\u06af\u06cc\u0631\u06cc\u062f \u062a\u0627 \u062f\u0633\u062a\u06cc \u0628\u0631\u0631\u0633\u06cc \u06a9\u0646\u06cc\u0645.',
      malformedTitle:
        '\u0627\u06cc\u0646 \u0634\u0646\u0627\u0633\u0647 \u0645\u0639\u062a\u0628\u0631 \u0628\u0647 \u0646\u0638\u0631 \u0646\u0645\u06cc\u200c\u0631\u0633\u062f',
      malformedBody:
        '\u0634\u0646\u0627\u0633\u0647\u0654 \u06af\u0648\u0627\u0647\u06cc \u0628\u0647 \u0634\u06a9\u0644 \u2066MEDAI26-\u2069 \u0648 \u067e\u0633 \u0627\u0632 \u0622\u0646 \u0634\u0634 \u0646\u0648\u06cc\u0633\u0647 \u0627\u0633\u062a \u06a9\u0647 \u0641\u0642\u0637 \u0627\u0632 \u0631\u0642\u0645\u200c\u0647\u0627\u06cc \u06f0 \u062a\u0627 \u06f9 \u0648 \u062d\u0631\u0641\u200c\u0647\u0627\u06cc A \u062a\u0627 F \u0633\u0627\u062e\u062a\u0647 \u0645\u06cc\u200c\u0634\u0648\u062f\u061b \u0631\u0648\u06cc \u06af\u0648\u0627\u0647\u06cc \u0633\u062e\u0646\u0631\u0627\u0646\u0627\u0646 \u2066MEDAI26-\u2069S \u0648 \u067e\u0646\u062c \u0646\u0648\u06cc\u0633\u0647\u0654 \u062f\u06cc\u06af\u0631 \u0627\u0632 \u0647\u0645\u06cc\u0646 \u0645\u062c\u0645\u0648\u0639\u0647 \u0627\u0633\u062a. \u0627\u06af\u0631 \u0634\u0646\u0627\u0633\u0647\u0654 \u0634\u0645\u0627 \u062d\u0631\u0641 \u062f\u06cc\u06af\u0631\u06cc \u062f\u0627\u0631\u062f\u060c \u0627\u0632 \u0633\u0648\u0627\u0628\u0642 \u0645\u0627 \u0646\u06cc\u0627\u0645\u062f\u0647 \u0627\u0633\u062a\u061b \u0634\u0646\u0627\u0633\u0647\u0654 \u0686\u0627\u067e\u200c\u0634\u062f\u0647 \u0632\u06cc\u0631 \u06a9\u062f QR \u0631\u0627 \u0628\u0631\u0631\u0633\u06cc \u06a9\u0646\u06cc\u062f.',
      needNameTitle:
        '\u0646\u0627\u0645 \u062f\u0627\u0631\u0646\u062f\u0647 \u0647\u0645 \u0644\u0627\u0632\u0645 \u0627\u0633\u062a',
      needNameBody:
        '\u0634\u0646\u0627\u0633\u0647 \u0628\u0647 \u062a\u0646\u0647\u0627\u06cc\u06cc \u0647\u06cc\u0686 \u0631\u06a9\u0648\u0631\u062f\u06cc \u0631\u0627 \u0628\u0627\u0632 \u0646\u0645\u06cc\u200c\u06a9\u0646\u062f. \u0646\u0627\u0645 \u0686\u0627\u067e\u200c\u0634\u062f\u0647 \u0631\u0648\u06cc \u06af\u0648\u0627\u0647\u06cc \u0631\u0627 \u062f\u0631 \u06a9\u0627\u062f\u0631 \u062f\u0648\u0645 \u0628\u0646\u0648\u06cc\u0633\u06cc\u062f \u0648 \u062f\u0648\u0628\u0627\u0631\u0647 \u0628\u0631\u0631\u0633\u06cc \u06a9\u0646\u06cc\u062f.',
      offlineTitle:
        '\u062f\u0633\u062a\u0631\u0633\u06cc \u0628\u0647 \u0622\u0631\u0634\u06cc\u0648 \u0645\u0645\u06a9\u0646 \u0646\u0634\u062f',
      offlineBody:
        '\u0628\u0631\u0631\u0633\u06cc \u0622\u063a\u0627\u0632 \u0634\u062f \u0627\u0645\u0627 \u0622\u0631\u0634\u06cc\u0648 \u067e\u0627\u0633\u062e \u0646\u062f\u0627\u062f\u061b \u0645\u0639\u0645\u0648\u0644\u0627\u064b \u06cc\u0639\u0646\u06cc \u0627\u062a\u0635\u0627\u0644 \u0642\u0637\u0639 \u0634\u062f\u0647 \u0627\u0633\u062a. \u06a9\u0645\u06cc \u0628\u0639\u062f \u062f\u0648\u0628\u0627\u0631\u0647 \u062a\u0644\u0627\u0634 \u06a9\u0646\u06cc\u062f. \u0647\u0646\u0648\u0632 \u0647\u06cc\u0686 \u0646\u062a\u06cc\u062c\u0647\u200c\u0627\u06cc \u062f\u0631\u0628\u0627\u0631\u0647\u0654 \u0627\u06cc\u0646 \u06af\u0648\u0627\u0647\u06cc \u06af\u0631\u0641\u062a\u0647 \u0646\u0634\u062f\u0647 \u0627\u0633\u062a.',
      brokenTitle: '\u0627\u06cc\u0646 \u0628\u0631\u0631\u0633\u06cc \u0627\u0646\u062c\u0627\u0645 \u0646\u0634\u062f',
      brokenBody:
        '\u0645\u0631\u0648\u0631\u06af\u0631 \u0634\u0645\u0627 \u0646\u062a\u0648\u0627\u0646\u0633\u062a \u0627\u06cc\u0646 \u0628\u0631\u0631\u0633\u06cc \u0631\u0627 \u06a9\u0627\u0645\u0644 \u06a9\u0646\u062f\u061b \u0627\u06cc\u0646 \u0635\u0641\u062d\u0647 \u0628\u0647 \u062c\u0627\u0648\u0627\u0627\u0633\u06a9\u0631\u06cc\u067e\u062a \u0648 Web Crypto \u0646\u06cc\u0627\u0632 \u062f\u0627\u0631\u062f. \u0628\u0627 \u0645\u0631\u0648\u0631\u06af\u0631\u06cc \u0628\u0647\u200c\u0631\u0648\u0632 \u062a\u0644\u0627\u0634 \u06a9\u0646\u06cc\u062f \u06cc\u0627 \u0628\u0627 \u0645\u0627 \u062a\u0645\u0627\u0633 \u0628\u06af\u06cc\u0631\u06cc\u062f \u062a\u0627 \u06af\u0648\u0627\u0647\u06cc \u0631\u0627 \u0628\u0631\u0627\u06cc \u0634\u0645\u0627 \u062a\u0623\u06cc\u06cc\u062f \u06a9\u0646\u06cc\u0645.',
    },
    fields: {
      recipient: '\u0635\u0627\u062f\u0631\u0634\u062f\u0647 \u0628\u0631\u0627\u06cc',
      credential: '\u0646\u0648\u0639 \u06af\u0648\u0627\u0647\u06cc',
      role: '\u0646\u0642\u0634',
      event: '\u0631\u0648\u06cc\u062f\u0627\u062f',
      certificateId: '\u0634\u0646\u0627\u0633\u0647\u0654 \u06af\u0648\u0627\u0647\u06cc',
      status: '\u0648\u0636\u0639\u06cc\u062a',
      statusValid: '\u0645\u0639\u062a\u0628\u0631',
      statusRevoked: '\u0628\u0627\u0637\u0644\u200c\u0634\u062f\u0647',
    },
    credential: {
      participation: { kind: '\u06af\u0648\u0627\u0647\u06cc \u0634\u0631\u06a9\u062a', qualifier: null },
      appreciation: {
        kind: '\u06af\u0648\u0627\u0647\u06cc \u062a\u0642\u062f\u06cc\u0631',
        qualifier: '\u0633\u062e\u0646\u0631\u0627\u0646 \u0628\u0631\u062c\u0633\u062a\u0647',
      },
      contribution: {
        kind: '\u06af\u0648\u0627\u0647\u06cc \u062a\u0642\u062f\u06cc\u0631',
        qualifier:
          '\u0645\u0634\u0627\u0631\u06a9\u062a\u200c\u06a9\u0646\u0646\u062f\u0647 \u0633\u062a\u0627\u062f \u0628\u0631\u06af\u0632\u0627\u0631\u06cc',
      },
      collaboration: { kind: '\u06af\u0648\u0627\u0647\u06cc \u0645\u0634\u0627\u0631\u06a9\u062a', qualifier: null },
    },
    event: {
      title:
        '\u062f\u0648\u0645\u06cc\u0646 \u0633\u0627\u0645\u06cc\u062a \u0647\u0648\u0634 \u0645\u0635\u0646\u0648\u0639\u06cc \u062f\u0631 \u0633\u0644\u0627\u0645\u062a',
      dates: '\u06f6 \u062a\u0627 \u06f8 \u0622\u0628\u0627\u0646 \u06f1\u06f4\u06f0\u06f5',
    },
    ownerNote:
      '\u0627\u0639\u062a\u0628\u0627\u0631\u0633\u0646\u062c\u06cc \u062a\u0646\u0647\u0627 \u0627\u0635\u0627\u0644\u062a \u06af\u0648\u0627\u0647\u06cc \u0631\u0627 \u062a\u0623\u06cc\u06cc\u062f \u0645\u06cc\u200c\u06a9\u0646\u062f. \u0641\u0627\u06cc\u0644 \u06af\u0648\u0627\u0647\u06cc \u062f\u0631 \u0627\u062e\u062a\u06cc\u0627\u0631 \u062e\u0648\u062f \u062f\u0627\u0631\u0646\u062f\u0647 \u0627\u0633\u062a.',
    contactCta: '\u062a\u0645\u0627\u0633 \u0628\u0627 \u0645\u0627',
    otherLanguage: { href: '/verify', label: 'English' },
  },
}
