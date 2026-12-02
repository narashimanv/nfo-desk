// NFO Desk data. The daily NFO tracker run updates ONLY this file.
// Every entry must come from the scheme's own scheme document (SID / KIM / ISID).
// Dates are 'YYYY-MM-DD'. min = minimum lumpsum only. fmLead = first fund manager + count of others.
// risk: { scale: 'MF', level: 1-6 (Low, Low to Moderate, Moderate, Moderately High, High, Very High), label }
//    or { scale: 'SIF', level: 1-5, label: 'Risk Level N' }.
// docLabel: 'Scheme document (SID)' / 'Scheme document (KIM)' / 'Scheme document (ISID)'.
window.NFO_DATA = {
  nfos: [
    { name: 'Bajaj Finserv Business Cycle Fund', amc: 'Bajaj Finserv Mutual Fund', category: 'Equity, business cycle theme', segment: 'MF', type: 'Open ended', open: '2026-11-20', close: '2026-12-04', fm: 'Sorbh Gupta, Bharat Hegde, Siddharth Chaudhary', fmLead: 'Sorbh Gupta + 2 others', min: '₹500', risk: { scale: 'MF', level: 6, label: 'Very High' }, doc: 'https://media.bajajamc.com/wp-content/uploads/2026/11/SID-Bajaj-Finserv-Business-Cycle-Fund.pdf', docLabel: 'Scheme document (SID)' },
    { name: 'Mirae Asset Contra Fund', amc: 'Mirae Asset Mutual Fund', category: 'Equity, contra', segment: 'MF', type: 'Open ended', open: '2026-11-27', close: '2026-12-11', fm: 'Vrijesh Kasera', fmLead: 'Vrijesh Kasera', min: '₹5,000', risk: { scale: 'MF', level: 6, label: 'Very High' }, doc: 'https://www.miraeassetmf.co.in/docs/default-source/sid/1-sid_mirae-asset-contra-fund.pdf', docLabel: 'Scheme document (SID)' },
    { name: 'WhiteOak Capital Contra Fund', amc: 'WhiteOak Capital Mutual Fund', category: 'Equity, contra', segment: 'MF', type: 'Open ended', open: '2026-12-01', close: '2026-12-15', fm: 'Ramesh Mantri (equity); Trupti Agarwal, Dheeresh Pathak (assistant FMs, equity); Piyush Baranwal (debt); Ashish Agrawal (arbitrage)', fmLead: 'Ramesh Mantri + 4 others', min: '₹500', risk: { scale: 'MF', level: 6, label: 'Very High' }, doc: 'https://content.whiteoakamc.com/White_Oak_Capital_Contra_Fund_SID_2fc749772d.pdf', docLabel: 'Scheme document (SID)' },
    { name: 'Altiva Active Asset Allocator Long-Short Fund', amc: 'Edelweiss Mutual Fund (Altiva SIF)', category: 'Active asset allocator long-short', segment: 'SIF', type: 'Interval', open: '2026-12-04', close: '2026-12-18', fm: 'Bharat Lahoti, Bhavesh Jain, Hetul Raval (debt), Amit Vora (commodity derivatives and overseas)', fmLead: 'Bharat Lahoti + 3 others', min: '₹10 lakh', risk: { scale: 'SIF', level: 3, label: 'Risk Level 3' }, doc: 'https://portal.amfiindia.com/spages/S-42.pdf', docLabel: 'Scheme document (ISID)' },
    { name: 'Abakkus Dynamic Asset Allocation Fund', amc: 'Abakkus Mutual Fund', category: 'Hybrid, dynamic asset allocation', segment: 'MF', type: 'Open ended', open: '2026-12-08', close: '2026-12-22', fm: 'Vinod Bhat, Abhishek Krishnaswami Srinivas', fmLead: 'Vinod Bhat + 1 other', min: '₹500', risk: { scale: 'MF', level: 6, label: 'Very High' }, doc: 'https://www.abakkusmf.com/uploads/Abakkus_Dynamic_Asset_Allocation_Fund_NFO_KIM_485e878082.pdf', docLabel: 'Scheme document (KIM)' }
  ],
  coming: [] // only NFOs with announced dates are listed; this stays empty
};
