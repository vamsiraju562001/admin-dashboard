// Static fixtures standing in for an API. Swap these for fetches when a
// backend exists — the pages only read the exported shapes.

export const kpis = [
  { id: 'revenue', label: 'Revenue', value: 284910, format: 'currency', delta: 12.4, series: [38, 41, 39, 46, 49, 52, 58] },
  { id: 'orders', label: 'Orders', value: 3482, format: 'number', delta: 6.1, series: [410, 425, 398, 452, 470, 488, 512] },
  { id: 'customers', label: 'Active customers', value: 1894, format: 'number', delta: -2.3, series: [290, 288, 276, 271, 268, 264, 259] },
  { id: 'aov', label: 'Avg. order value', value: 81.82, format: 'currency', delta: 3.8, series: [76, 77, 79, 78, 80, 81, 82] },
]

export const revenueByMonth = [
  { month: 'Jan', current: 18400, previous: 15200 },
  { month: 'Feb', current: 19850, previous: 16100 },
  { month: 'Mar', current: 22100, previous: 18900 },
  { month: 'Apr', current: 21400, previous: 19600 },
  { month: 'May', current: 24900, previous: 20100 },
  { month: 'Jun', current: 26750, previous: 21800 },
  { month: 'Jul', current: 25300, previous: 22400 },
  { month: 'Aug', current: 28100, previous: 23050 },
  { month: 'Sep', current: 29600, previous: 24700 },
  { month: 'Oct', current: 31200, previous: 25900 },
  { month: 'Nov', current: 34050, previous: 27300 },
  { month: 'Dec', current: 36400, previous: 28800 },
]

export const ordersByChannel = [
  { channel: 'Organic search', orders: 1284 },
  { channel: 'Direct', orders: 862 },
  { channel: 'Paid social', orders: 627 },
  { channel: 'Email', orders: 391 },
  { channel: 'Referral', orders: 218 },
]

export const deviceSplit = [
  { label: 'Share of sessions', mobile: 58, desktop: 31, tablet: 11 },
]

export const orders = [
  { id: 'ORD-4821', customer: 'Lena Ortiz', email: 'lena.ortiz@example.com', channel: 'Organic search', total: 248.0, status: 'paid', date: '2026-11-28' },
  { id: 'ORD-4820', customer: 'Marcus Adeyemi', email: 'm.adeyemi@example.com', channel: 'Paid social', total: 92.5, status: 'pending', date: '2026-11-28' },
  { id: 'ORD-4819', customer: 'Priya Raman', email: 'priya.r@example.com', channel: 'Email', total: 1340.0, status: 'paid', date: '2026-11-27' },
  { id: 'ORD-4818', customer: 'Tomas Novak', email: 'tnovak@example.com', channel: 'Direct', total: 56.75, status: 'refunded', date: '2026-11-27' },
  { id: 'ORD-4817', customer: 'Aisha Bello', email: 'aisha.bello@example.com', channel: 'Organic search', total: 410.2, status: 'paid', date: '2026-11-26' },
  { id: 'ORD-4816', customer: 'Daniel Fischer', email: 'd.fischer@example.com', channel: 'Referral', total: 189.0, status: 'failed', date: '2026-11-26' },
  { id: 'ORD-4815', customer: 'Yuki Tanaka', email: 'yuki.tanaka@example.com', channel: 'Direct', total: 772.4, status: 'paid', date: '2026-11-25' },
  { id: 'ORD-4814', customer: 'Sofia Rossi', email: 'sofia.rossi@example.com', channel: 'Email', total: 64.0, status: 'pending', date: '2026-11-25' },
  { id: 'ORD-4813', customer: 'Omar Haddad', email: 'omar.h@example.com', channel: 'Paid social', total: 325.9, status: 'paid', date: '2026-11-24' },
  { id: 'ORD-4812', customer: 'Grace Mwangi', email: 'g.mwangi@example.com', channel: 'Organic search', total: 97.3, status: 'paid', date: '2026-11-24' },
  { id: 'ORD-4811', customer: 'Henrik Olsen', email: 'h.olsen@example.com', channel: 'Direct', total: 1580.0, status: 'paid', date: '2026-11-23' },
  { id: 'ORD-4810', customer: 'Camila Duarte', email: 'c.duarte@example.com', channel: 'Referral', total: 43.5, status: 'refunded', date: '2026-11-23' },
  { id: 'ORD-4809', customer: 'Ethan Clarke', email: 'ethan.clarke@example.com', channel: 'Email', total: 212.0, status: 'paid', date: '2026-11-22' },
  { id: 'ORD-4808', customer: 'Nadia Petrova', email: 'n.petrova@example.com', channel: 'Paid social', total: 158.25, status: 'pending', date: '2026-11-22' },
  { id: 'ORD-4807', customer: 'Liam Murphy', email: 'liam.murphy@example.com', channel: 'Organic search', total: 689.0, status: 'paid', date: '2026-11-21' },
  { id: 'ORD-4806', customer: 'Fatima Zahra', email: 'f.zahra@example.com', channel: 'Direct', total: 74.9, status: 'failed', date: '2026-11-21' },
  { id: 'ORD-4805', customer: 'Jonas Weber', email: 'jonas.weber@example.com', channel: 'Email', total: 455.0, status: 'paid', date: '2026-11-20' },
  { id: 'ORD-4804', customer: 'Mei Lin', email: 'mei.lin@example.com', channel: 'Referral', total: 128.6, status: 'paid', date: '2026-11-20' },
  { id: 'ORD-4803', customer: 'Carlos Mendes', email: 'c.mendes@example.com', channel: 'Paid social', total: 301.0, status: 'pending', date: '2026-11-19' },
  { id: 'ORD-4802', customer: 'Ingrid Larsen', email: 'i.larsen@example.com', channel: 'Organic search', total: 920.75, status: 'paid', date: '2026-11-19' },
  { id: 'ORD-4801', customer: 'Samuel Okoro', email: 's.okoro@example.com', channel: 'Direct', total: 66.0, status: 'refunded', date: '2026-11-18' },
  { id: 'ORD-4800', customer: 'Elena Vasquez', email: 'e.vasquez@example.com', channel: 'Email', total: 177.4, status: 'paid', date: '2026-11-18' },
]

export const customers = [
  { id: 'CUS-1041', name: 'Lena Ortiz', email: 'lena.ortiz@example.com', plan: 'Business', orders: 24, spend: 5820.0, status: 'active', joined: '2024-03-14' },
  { id: 'CUS-1040', name: 'Marcus Adeyemi', email: 'm.adeyemi@example.com', plan: 'Starter', orders: 6, spend: 410.5, status: 'active', joined: '2025-01-09' },
  { id: 'CUS-1039', name: 'Priya Raman', email: 'priya.r@example.com', plan: 'Enterprise', orders: 58, spend: 24180.0, status: 'active', joined: '2023-07-22' },
  { id: 'CUS-1038', name: 'Tomas Novak', email: 'tnovak@example.com', plan: 'Starter', orders: 2, spend: 96.75, status: 'churned', joined: '2025-06-30' },
  { id: 'CUS-1037', name: 'Aisha Bello', email: 'aisha.bello@example.com', plan: 'Business', orders: 31, spend: 7940.2, status: 'active', joined: '2024-01-18' },
  { id: 'CUS-1036', name: 'Daniel Fischer', email: 'd.fischer@example.com', plan: 'Starter', orders: 4, spend: 289.0, status: 'at-risk', joined: '2025-09-02' },
  { id: 'CUS-1035', name: 'Yuki Tanaka', email: 'yuki.tanaka@example.com', plan: 'Enterprise', orders: 44, spend: 18620.4, status: 'active', joined: '2023-11-05' },
  { id: 'CUS-1034', name: 'Sofia Rossi', email: 'sofia.rossi@example.com', plan: 'Starter', orders: 9, spend: 512.0, status: 'active', joined: '2025-02-27' },
  { id: 'CUS-1033', name: 'Omar Haddad', email: 'omar.h@example.com', plan: 'Business', orders: 17, spend: 3825.9, status: 'at-risk', joined: '2024-08-11' },
  { id: 'CUS-1032', name: 'Grace Mwangi', email: 'g.mwangi@example.com', plan: 'Starter', orders: 11, spend: 697.3, status: 'active', joined: '2025-04-16' },
  { id: 'CUS-1031', name: 'Henrik Olsen', email: 'h.olsen@example.com', plan: 'Enterprise', orders: 62, spend: 31580.0, status: 'active', joined: '2023-05-29' },
  { id: 'CUS-1030', name: 'Camila Duarte', email: 'c.duarte@example.com', plan: 'Starter', orders: 1, spend: 43.5, status: 'churned', joined: '2025-10-08' },
  { id: 'CUS-1029', name: 'Ethan Clarke', email: 'ethan.clarke@example.com', plan: 'Business', orders: 20, spend: 4212.0, status: 'active', joined: '2024-05-20' },
  { id: 'CUS-1028', name: 'Nadia Petrova', email: 'n.petrova@example.com', plan: 'Starter', orders: 7, spend: 358.25, status: 'active', joined: '2025-03-12' },
  { id: 'CUS-1027', name: 'Liam Murphy', email: 'liam.murphy@example.com', plan: 'Business', orders: 28, spend: 6689.0, status: 'active', joined: '2024-02-03' },
  { id: 'CUS-1026', name: 'Fatima Zahra', email: 'f.zahra@example.com', plan: 'Starter', orders: 3, spend: 174.9, status: 'at-risk', joined: '2025-08-19' },
  { id: 'CUS-1025', name: 'Jonas Weber', email: 'jonas.weber@example.com', plan: 'Business', orders: 22, spend: 5455.0, status: 'active', joined: '2024-06-07' },
  { id: 'CUS-1024', name: 'Mei Lin', email: 'mei.lin@example.com', plan: 'Starter', orders: 12, spend: 828.6, status: 'active', joined: '2025-01-25' },
]

export const activity = [
  { id: 1, who: 'Priya Raman', what: 'upgraded to Enterprise', when: '12 min ago', kind: 'good' },
  { id: 2, who: 'ORD-4816', what: 'payment failed — card declined', when: '41 min ago', kind: 'critical' },
  { id: 3, who: 'Omar Haddad', what: 'flagged at risk after 60 days idle', when: '2 hours ago', kind: 'warning' },
  { id: 4, who: 'ORD-4818', what: 'refunded in full', when: '3 hours ago', kind: 'serious' },
  { id: 5, who: 'Aisha Bello', what: 'placed a $410.20 order', when: '5 hours ago', kind: 'good' },
  { id: 6, who: 'Camila Duarte', what: 'cancelled subscription', when: 'Yesterday', kind: 'critical' },
]
