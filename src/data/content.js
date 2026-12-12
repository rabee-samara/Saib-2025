export const TABS = ["At a Glance", "Year in Review", "Investment Case"];

export const AWARDS = [
  "Product of the Year 2025 in Saudi Arabia for the Travel Card and Travel Account.",
  "Most Innovative Retail Banking Product in Saudi Arabia, International Finance Awards 2025.",
  "Best Mobile Banking App in Saudi Arabia for the new retail app, International Finance Awards 2025.",
  "Ranked fourth among the top 10 most influential banking and finance brands in Saudi Arabia by IPSOS.",
  "Straight Through Processing excellence award from Citi, achieving over 99% STP in commercial payments.",
  "Named among the world’s greenest companies by Newsweek.",
  "Recognized as one of the most innovative financial services companies in the Middle East by Fast Company.",
];

export const CERTS = [
  ["ISO 37301 Compliance Management System certification"],
  ["ISO/IEC 27001:2022 Information Security certification"],
  ["PCI DSS v4.0", "certification for payment card data security"],
];

// cur / prevCur: "sar" = رمز الريال، "$" = دولار، null = بدون
export const FINANCIALS = [
  { label: "Total assets", cur: "sar", value: "173 bn", prevCur: "sar", prev: "157 BN" },
  { label: "Total equity", cur: "sar", value: "22.43 bn", prevCur: "sar", prev: "21.13 BN" },
  { label: "Total investment portfolio", cur: "sar", value: "47.2 bn", prevCur: "sar", prev: "41 BN" },
  { label: "Net income", cur: "sar", value: "2,431 MN", prevCur: "sar", prev: "1,957 MN" },
  { label: "Total income", cur: "$", value: "4,794 MN", prevCur: "sar", prev: "4,178 MN" },
  { label: "Return on Equity (ROE)", cur: null, value: "14.76 %", prevCur: null, prev: "12.75%" },
];
