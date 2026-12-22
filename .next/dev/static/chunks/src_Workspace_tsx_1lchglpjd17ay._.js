(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/Workspace.tsx [app-client] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AchievementGrid",
    ()=>AchievementGrid,
    "SearchBox",
    ()=>SearchBox,
    "Table",
    ()=>Table,
    "Workspace",
    ()=>Workspace
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/activity.mjs [app-client] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-column.mjs [app-client] (ecmascript) <export default as BarChart3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bell.mjs [app-client] (ecmascript) <export default as Bell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar-days.mjs [app-client] (ecmascript) <export default as CalendarDays>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/credit-card.mjs [app-client] (ecmascript) <export default as CreditCard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dumbbell$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dumbbell$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/dumbbell.mjs [app-client] (ecmascript) <export default as Dumbbell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flame.mjs [app-client] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layout-dashboard.mjs [app-client] (ecmascript) <export default as LayoutDashboard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/log-out.mjs [app-client] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.mjs [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$qr$2d$code$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__QrCode$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/qr-code.mjs [app-client] (ecmascript) <export default as QrCode>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/settings.mjs [app-client] (ecmascript) <export default as Settings>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trash.mjs [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trophy.mjs [app-client] (ecmascript) <export default as Trophy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.mjs [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wallet$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Wallet$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/wallet.mjs [app-client] (ecmascript) <export default as Wallet>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-router/dist/development/chunk-Z7SQORRT.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/Public.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Club$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/Club.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$brand$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/brand.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/model.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/WorkspaceBackend.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Operations$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/Operations.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$RenewalCenter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/RenewalCenter.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Platform$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/Platform.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
;
;
;
;
const Coaching = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lazy"])(()=>__turbopack_context__.A("[project]/src/Coaching.tsx [app-client] (ecmascript, async loader)").then((module)=>({
            default: module.Coaching
        })));
_c = Coaching;
const Reports = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lazy"])(()=>__turbopack_context__.A("[project]/src/Reports.tsx [app-client] (ecmascript, async loader)").then((module)=>({
            default: module.Reports
        })));
_c1 = Reports;
const AttendanceChart = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lazy"])(()=>__turbopack_context__.A("[project]/src/AttendanceChart.tsx [app-client] (ecmascript, async loader)"));
_c2 = AttendanceChart;
const ClubManagement = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lazy"])(()=>__turbopack_context__.A("[project]/src/ClubAdmin.tsx [app-client] (ecmascript, async loader)").then((module)=>({
            default: module.ClubManagement
        })));
_c3 = ClubManagement;
const ClubInbox = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lazy"])(()=>__turbopack_context__.A("[project]/src/ClubAdmin.tsx [app-client] (ecmascript, async loader)").then((module)=>({
            default: module.ClubInbox
        })));
_c4 = ClubInbox;
const DemoOffers = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lazy"])(()=>__turbopack_context__.A("[project]/src/ClubAdmin.tsx [app-client] (ecmascript, async loader)").then((module)=>({
            default: module.DemoOffers
        })));
_c5 = DemoOffers;
const CampaignManagement = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lazy"])(()=>__turbopack_context__.A("[project]/src/ClubAdmin.tsx [app-client] (ecmascript, async loader)").then((module)=>({
            default: module.CampaignManagement
        })));
_c6 = CampaignManagement;
const links = {
    overview: [
        'Overview',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__["LayoutDashboard"]
    ],
    members: [
        'Members',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"]
    ],
    plans: [
        'Membership plans',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"]
    ],
    attendance: [
        'Attendance',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"]
    ],
    qr: [
        'QR check-in',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$qr$2d$code$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__QrCode$3e$__["QrCode"]
    ],
    payments: [
        'Payments',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__["CreditCard"]
    ],
    expenses: [
        'Expenses',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wallet$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Wallet$3e$__["Wallet"]
    ],
    coaching: [
        'Coaching',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dumbbell$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dumbbell$3e$__["Dumbbell"]
    ],
    leaderboard: [
        'Leaderboard',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"]
    ],
    notifications: [
        'Notifications',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"]
    ],
    settings: [
        'Settings',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"]
    ],
    history: [
        'History',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"]
    ],
    scan: [
        'Scan',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$qr$2d$code$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__QrCode$3e$__["QrCode"]
    ],
    progress: [
        'Progress',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"]
    ],
    profile: [
        'Profile',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"]
    ],
    gyms: [
        'Gyms',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"]
    ],
    support: [
        'Support tickets',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"]
    ],
    subscriptions: [
        'Subscriptions',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__["CreditCard"]
    ],
    audit: [
        'Audit log',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"]
    ],
    rewards: [
        'Rewards',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"]
    ],
    website: [
        'Website management',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"]
    ],
    admissions: [
        'Admissions',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"]
    ],
    enquiries: [
        'Enquiries',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"]
    ],
    offers: [
        'Offers',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"]
    ],
    reports: [
        'Reports',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"]
    ],
    analytics: [
        'Analytics',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"]
    ],
    renewals: [
        'Membership Renewals',
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"]
    ]
};
const views = {
    owner: [
        'overview',
        'members',
        'plans',
        'admissions',
        'attendance',
        'qr',
        'payments',
        'renewals',
        'expenses',
        'coaching',
        'leaderboard',
        'rewards',
        'enquiries',
        'offers',
        'reports',
        'audit',
        'website',
        'settings',
        'notifications'
    ],
    manager: [
        'overview',
        'members',
        'admissions',
        'attendance',
        'qr',
        'payments',
        'renewals',
        'enquiries',
        'notifications'
    ],
    reception: [
        'overview',
        'members',
        'admissions',
        'attendance',
        'qr',
        'payments',
        'renewals',
        'enquiries',
        'notifications'
    ],
    trainer: [
        'overview',
        'members',
        'coaching',
        'attendance'
    ],
    member: [
        'overview',
        'history',
        'scan',
        'progress',
        'profile',
        'coaching',
        'leaderboard',
        'rewards',
        'payments',
        'renewals',
        'notifications',
        'offers'
    ],
    'super-admin': [
        'overview',
        'gyms',
        'subscriptions',
        'analytics',
        'support',
        'audit'
    ]
};
function Workspace({ role, gym, demo = false, session, access = [], onSelect, onLogout, demoControls, demoMember }) {
    _s();
    const { db, rpc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"])();
    const location1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocation"])();
    const navigate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNavigate"])();
    const base = demo ? location1.pathname.startsWith('/demo/') ? '/demo/' + role : '/' + role + '/dashboard' : role === 'owner' ? '/admin' : role === 'super-admin' ? '/platform-admin' : '/' + role;
    const segment = location1.pathname.slice(base.length).split('/')[1];
    const view = !segment || segment === 'dashboard' ? 'overview' : segment;
    const query = demo ? base.startsWith('/demo/') ? '?gym=' + gym.slug : '?demo=1' : '';
    const href = (to)=>base + (to === 'overview' ? '' : '/' + to) + query;
    const [data, setData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["empty"]);
    const [staffProfiles, setStaffProfiles] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [feedback, setFeedback] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(role !== 'super-admin');
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [menu, setMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [compact, setCompact] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [logo, setLogo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Workspace.useEffect": ()=>{
            if (demo || gym.slug !== __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$brand$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["brand"].slug) return;
            let live = true;
            rpc('get_transformation_website').then({
                "Workspace.useEffect": (result)=>{
                    if (live) setLogo(result?.content.logo);
                }
            }["Workspace.useEffect"], {
                "Workspace.useEffect": ()=>undefined
            }["Workspace.useEffect"]);
            return ({
                "Workspace.useEffect": ()=>{
                    live = false;
                }
            })["Workspace.useEffect"];
        }
    }["Workspace.useEffect"], [
        demo,
        gym.slug,
        rpc
    ]);
    async function loadExtras() {
        if (!demo || !db || role === 'super-admin') return;
        const [profiles, fb] = await Promise.all([
            db.from('demo_staff_profiles').select('*').eq('gym_id', gym.id),
            [
                'owner',
                'trainer',
                'member'
            ].includes(role) ? db.from('demo_member_feedback').select('*').eq('gym_id', gym.id).order('created_at', {
                ascending: false
            }) : Promise.resolve({
                data: [],
                error: null
            })
        ]);
        if (!profiles.error && profiles.data) setStaffProfiles(profiles.data);
        if (!fb.error && fb.data) setFeedback(fb.data);
    }
    async function reload() {
        if (role === 'super-admin') return;
        const [result] = await Promise.all([
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadGym"])(gym.id, db),
            loadExtras()
        ]);
        setData(result);
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Workspace.useEffect": ()=>{
            if (role === 'super-admin') return;
            let live = true;
            async function refresh() {
                try {
                    const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadGym"])(gym.id, db);
                    let nextProfiles = [];
                    let nextFeedback = [];
                    if (demo && db) {
                        const [profiles, fb] = await Promise.all([
                            db.from('demo_staff_profiles').select('*').eq('gym_id', gym.id),
                            [
                                'owner',
                                'trainer',
                                'member'
                            ].includes(role) ? db.from('demo_member_feedback').select('*').eq('gym_id', gym.id).order('created_at', {
                                ascending: false
                            }) : Promise.resolve({
                                data: [],
                                error: null
                            })
                        ]);
                        if (!profiles.error && profiles.data) nextProfiles = profiles.data;
                        if (!fb.error && fb.data) nextFeedback = fb.data;
                    }
                    if (live) {
                        setData(result);
                        setStaffProfiles(nextProfiles);
                        setFeedback(nextFeedback);
                        setError('');
                    }
                } catch (err) {
                    if (live) setError((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["message"])(err));
                } finally{
                    if (live) setLoading(false);
                }
            }
            void refresh();
            const timer = role === 'owner' || role === 'reception' || role === 'manager' ? setInterval({
                "Workspace.useEffect": ()=>{
                    if (document.visibilityState === 'visible' && navigator.onLine) void refresh();
                }
            }["Workspace.useEffect"], 45000) : undefined;
            return ({
                "Workspace.useEffect": ()=>{
                    live = false;
                    clearInterval(timer);
                }
            })["Workspace.useEffect"];
        }
    }["Workspace.useEffect"], [
        gym.id,
        db,
        role,
        demo
    ]);
    const allowed = views[role];
    const memberId = demo ? demoMember : data.members.find((m)=>m.user_id === session?.user.id)?.id;
    const context = {
        data,
        role,
        gym,
        demo,
        reload,
        memberId,
        logo,
        staffProfiles,
        feedback
    };
    const inbox = data.notifications.filter((n)=>!n.cancelled_at);
    const unread = inbox.filter((n)=>!data.notification_reads.some((r)=>r.notification_id === n.id)).length;
    const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone);
    const title = allowed.includes(view) ? links[view][0] : 'Page unavailable';
    const mobile = role === 'member' ? allowed.slice(0, 5) : allowed.slice(0, 4);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: compact ? 'workspace compact' : 'workspace',
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: menu ? 'sidebar open' : 'sidebar',
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sidebar-brand",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Club$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ClubMark"], {
                                logo: logo,
                                name: role === 'super-admin' ? 'Newbhar Technologies' : demo ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$brand$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["brand"].name : gym.name
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 127,
                                columnNumber: 89
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "menu-button icon-button",
                                "aria-label": "Close sidebar",
                                onClick: ()=>setMenu(false),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {}, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 127,
                                    columnNumber: 290
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 127,
                                columnNumber: 188
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 127,
                        columnNumber: 58
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "gym-chip",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "avatar",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initials"])(role === 'super-admin' ? 'Newbhar' : gym.name)
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 128,
                                columnNumber: 33
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: role === 'super-admin' ? 'Newbhar Technologies' : gym.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 128,
                                        columnNumber: 125
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["roles"][role]
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 128,
                                        columnNumber: 192
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 128,
                                columnNumber: 120
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 128,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Workspace navigation",
                        children: allowed.map((k)=>{
                            const [label, Icon] = links[k];
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NavLink"], {
                                end: k === 'overview',
                                to: href(k),
                                "aria-label": label,
                                title: label,
                                onClick: ()=>setMenu(false),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 129,
                                        columnNumber: 222
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            label,
                                            k === 'notifications' && unread > 0 ? ' (' + unread + ')' : ''
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 129,
                                        columnNumber: 239
                                    }, this)
                                ]
                            }, k, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 129,
                                columnNumber: 105
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 129,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sidebar-end",
                        children: demo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Link"], {
                            to: "/",
                            children: [
                                "Back to Transformation Fitness & Gym ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                    size: 16
                                }, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 130,
                                    columnNumber: 94
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Workspace.tsx",
                            lineNumber: 130,
                            columnNumber: 44
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Link"], {
                                    to: "/contact",
                                    children: "Help & support"
                                }, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 130,
                                    columnNumber: 131
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "button secondary",
                                    onClick: async ()=>{
                                        await onLogout?.();
                                        navigate('/login');
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/src/Workspace.tsx",
                                            lineNumber: 130,
                                            columnNumber: 274
                                        }, this),
                                        " Sign out"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 130,
                                    columnNumber: 172
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Workspace.tsx",
                            lineNumber: 130,
                            columnNumber: 129
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 130,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 127,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "work-body",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: "work-top",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "menu-button icon-button",
                                "aria-label": "Open sidebar",
                                "aria-expanded": menu,
                                onClick: ()=>setMenu(!menu),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {}, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 133,
                                    columnNumber: 158
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 133,
                                columnNumber: 36
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "desktop-sidebar-toggle icon-button",
                                "aria-label": compact ? 'Expand sidebar' : 'Collapse sidebar',
                                "aria-pressed": compact,
                                onClick: ()=>setCompact(!compact),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                    size: 18
                                }, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 133,
                                    columnNumber: 344
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 133,
                                columnNumber: 174
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "breadcrumb",
                                children: [
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["roles"][role],
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                        size: 14
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 133,
                                        columnNumber: 413
                                    }, this),
                                    " ",
                                    title
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 133,
                                columnNumber: 370
                            }, this),
                            !demo && access.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "switches",
                                children: [
                                    "Workspace",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        value: gym.id,
                                        onChange: (e)=>onSelect?.(e.target.value),
                                        children: access.map((a)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: a.gym_id,
                                                children: a.gyms.name
                                            }, a.gym_id, false, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 134,
                                                columnNumber: 160
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 134,
                                        columnNumber: 77
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 134,
                                columnNumber: 40
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 133,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        className: "work-main",
                        children: [
                            demo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "notice demo-notice",
                                children: "DEMO MODE — You are exploring a sample gym. Changes will not affect real data."
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 137,
                                columnNumber: 18
                            }, this),
                            demoControls,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "work-heading",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "eyebrow",
                                                children: role === 'super-admin' ? 'PLATFORM ADMINISTRATION' : gym.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 139,
                                                columnNumber: 44
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                children: view === 'overview' ? role === 'member' ? `Welcome, ${data.members.find((m)=>m.id === memberId)?.name.split(' ')[0] ?? 'member'}` : role === 'owner' ? 'Gym overview' : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["roles"][role] + ' overview' : title
                                            }, void 0, false, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 140,
                                                columnNumber: 11
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: view === 'overview' ? new Intl.DateTimeFormat('en-IN', {
                                                    dateStyle: 'full',
                                                    timeZone: gym.timezone
                                                }).format(new Date()) : ''
                                            }, void 0, false, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 141,
                                                columnNumber: 11
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 139,
                                        columnNumber: 39
                                    }, this),
                                    view === 'overview' && role === 'member' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Link"], {
                                        className: "button primary",
                                        to: href('scan'),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$qr$2d$code$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__QrCode$3e$__["QrCode"], {
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 142,
                                                columnNumber: 107
                                            }, this),
                                            " QR Check-in"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 142,
                                        columnNumber: 56
                                    }, this),
                                    view === 'overview' && [
                                        'owner',
                                        'reception',
                                        'manager'
                                    ].includes(role) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Link"], {
                                        className: "button primary",
                                        to: href('members'),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 143,
                                                columnNumber: 139
                                            }, this),
                                            " Manage members"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 143,
                                        columnNumber: 85
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 139,
                                columnNumber: 9
                            }, this),
                            error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "notice error",
                                role: "alert",
                                children: error
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 145,
                                columnNumber: 18
                            }, this) : loading && role !== 'super-admin' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SkeletonGrid"], {}, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 145,
                                columnNumber: 109
                            }, this) : !allowed.includes(view) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Link"], {
                                to: href('overview'),
                                children: "Return to overview"
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 146,
                                columnNumber: 37
                            }, this) : role === 'super-admin' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Platform$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Platform"], {
                                demo: demo,
                                view: view
                            }, view, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 147,
                                columnNumber: 36
                            }, this) : view === 'overview' ? role === 'member' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MemberOverview, {
                                ...context
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 148,
                                columnNumber: 53
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Overview, {
                                ...context,
                                today: today,
                                href: href
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 148,
                                columnNumber: 86
                            }, this) : view === 'members' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Operations$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Members"], {
                                ...context,
                                exportRows: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["downloadReport"])('fitstreak-members.csv', [
                                        [
                                            'ID',
                                            'Name',
                                            'Phone',
                                            'Status'
                                        ],
                                        ...data.members.map((m)=>[
                                                m.id,
                                                m.name,
                                                m.phone,
                                                m.status
                                            ])
                                    ])
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 149,
                                columnNumber: 32
                            }, this) : view === 'website' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
                                fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SkeletonGrid"], {}, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 150,
                                    columnNumber: 52
                                }, this),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ClubManagement, {
                                    gym: gym,
                                    demo: demo
                                }, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 150,
                                    columnNumber: 69
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 150,
                                columnNumber: 32
                            }, this) : view === 'reports' || view === 'audit' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
                                fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SkeletonGrid"], {}, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 151,
                                    columnNumber: 72
                                }, this),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reports, {
                                    ...context,
                                    view: view
                                }, view, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 151,
                                    columnNumber: 89
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 151,
                                columnNumber: 52
                            }, this) : view === 'renewals' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$RenewalCenter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RenewalCenter"], {
                                ...context
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 152,
                                columnNumber: 33
                            }, this) : view === 'offers' ? role === 'owner' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
                                fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SkeletonGrid"], {}, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 153,
                                    columnNumber: 66
                                }, this),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CampaignManagement, {
                                    gym: gym,
                                    demo: demo,
                                    plans: data.plans
                                }, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 153,
                                    columnNumber: 83
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 153,
                                columnNumber: 46
                            }, this) : demo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
                                fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SkeletonGrid"], {}, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 153,
                                    columnNumber: 182
                                }, this),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DemoOffers, {
                                    gym: gym
                                }, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 153,
                                    columnNumber: 199
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 153,
                                columnNumber: 162
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                                title: "Membership offers",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Link"], {
                                    className: "button primary",
                                    to: "/offers",
                                    children: [
                                        "View current offers ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/src/Workspace.tsx",
                                            lineNumber: 153,
                                            columnNumber: 333
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 153,
                                    columnNumber: 267
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 153,
                                columnNumber: 234
                            }, this) : view === 'admissions' || view === 'enquiries' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
                                fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SkeletonGrid"], {}, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 154,
                                    columnNumber: 79
                                }, this),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ClubInbox, {
                                    gym: gym,
                                    demo: demo,
                                    kind: view,
                                    reload: reload,
                                    plans: data.plans
                                }, view, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 154,
                                    columnNumber: 96
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 154,
                                columnNumber: 59
                            }, this) : [
                                'attendance',
                                'qr',
                                'history',
                                'scan',
                                'progress'
                            ].includes(view) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Operations$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Attendance"], {
                                ...context,
                                view: view
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 155,
                                columnNumber: 76
                            }, this) : [
                                'plans',
                                'payments',
                                'expenses'
                            ].includes(view) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Operations$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Finance"], {
                                ...context,
                                view: view
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 156,
                                columnNumber: 60
                            }, this) : view === 'coaching' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
                                fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SkeletonGrid"], {}, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 157,
                                    columnNumber: 53
                                }, this),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Coaching, {
                                    ...context
                                }, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 157,
                                    columnNumber: 70
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 157,
                                columnNumber: 33
                            }, this) : view === 'leaderboard' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Leaderboard, {
                                ...context
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 157,
                                columnNumber: 133
                            }, this) : view === 'rewards' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rewards, {
                                ...context
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 157,
                                columnNumber: 184
                            }, this) : view === 'notifications' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                                title: `Inbox · ${unread} unread`,
                                children: inbox.length ? inbox.map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "listing",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: n.message
                                            }, void 0, false, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 158,
                                                columnNumber: 143
                                            }, this),
                                            !data.notification_reads.some((r)=>r.notification_id === n.id) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                                                label: "Mark as read",
                                                success: "",
                                                submit: async ()=>{
                                                    await rpc('mark_notification_read', {
                                                        g: gym.id,
                                                        n: n.id
                                                    });
                                                    await reload();
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {}, void 0, false, {
                                                    fileName: "[project]/src/Workspace.tsx",
                                                    lineNumber: 159,
                                                    columnNumber: 207
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 159,
                                                columnNumber: 74
                                            }, this)
                                        ]
                                    }, n.id, true, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 158,
                                        columnNumber: 107
                                    }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "You’re all caught up."
                                }, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 160,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 158,
                                columnNumber: 38
                            }, this) : view === 'settings' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SettingsView, {
                                ...context
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 161,
                                columnNumber: 33
                            }, this) : (()=>{
                                const current = data.members.find((m)=>m.id === memberId);
                                const coach = staffProfiles.find((s)=>s.user_id === current?.trainer_id);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                                    title: "Membership profile",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: current?.name ?? 'No linked member record.'
                                        }, void 0, false, {
                                            fileName: "[project]/src/Workspace.tsx",
                                            lineNumber: 164,
                                            columnNumber: 54
                                        }, this),
                                        memberId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: [
                                                "Member ID ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                    children: memberId
                                                }, void 0, false, {
                                                    fileName: "[project]/src/Workspace.tsx",
                                                    lineNumber: 164,
                                                    columnNumber: 132
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/Workspace.tsx",
                                            lineNumber: 164,
                                            columnNumber: 119
                                        }, this),
                                        current?.trainer_id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: [
                                                "Assigned trainer: ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: coach ? `${coach.name} · ${coach.specialty}` : current.trainer_id
                                                }, void 0, false, {
                                                    fileName: "[project]/src/Workspace.tsx",
                                                    lineNumber: 165,
                                                    columnNumber: 60
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/Workspace.tsx",
                                            lineNumber: 165,
                                            columnNumber: 39
                                        }, this),
                                        memberId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                                            label: "Save notification preference",
                                            submit: async (v)=>{
                                                await rpc('set_renewal_reminders', {
                                                    g: gym.id,
                                                    enabled: v.has('reminders')
                                                });
                                                await reload();
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "checkbox",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "checkbox",
                                                        name: "reminders",
                                                        defaultChecked: current?.renewal_reminders ?? true
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/Workspace.tsx",
                                                        lineNumber: 167,
                                                        columnNumber: 45
                                                    }, this),
                                                    " Receive in-app renewal and expiry reminders"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 167,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/Workspace.tsx",
                                            lineNumber: 166,
                                            columnNumber: 28
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 164,
                                    columnNumber: 20
                                }, this);
                            })()
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 136,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "bottom-nav",
                        "aria-label": "Mobile shortcuts",
                        children: mobile.map((k)=>{
                            const [label, Icon] = links[k];
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NavLink"], {
                                end: k === 'overview',
                                to: href(k),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                        size: 19
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 171,
                                        columnNumber: 176
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: role === 'member' && k === 'overview' ? 'Home' : label
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 171,
                                        columnNumber: 193
                                    }, this)
                                ]
                            }, k, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 171,
                                columnNumber: 123
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 171,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 132,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Workspace.tsx",
        lineNumber: 126,
        columnNumber: 10
    }, this);
}
_s(Workspace, "/keoosW8DQmCoqa8Rt9UhkPopvk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNavigate"]
    ];
});
_c7 = Workspace;
function Overview({ data, role, today, gym, href }) {
    const active = data.members.filter((m)=>m.status === 'active' && data.memberships.some((t)=>t.member_id === m.id && t.starts <= today && t.ends >= today)).length;
    const visits = data.attendance.filter((a)=>a.attendance_date === today).length;
    const collectedToday = data.payments.filter((p)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone, new Date(p.created_at)) === today).reduce((sum, p)=>sum + p.amount, 0);
    const refundedToday = data.payment_refunds.filter((p)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone, new Date(p.created_at)) === today).reduce((sum, p)=>sum + p.amount, 0);
    const revenue = data.payments.filter((p)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone, new Date(p.created_at)).startsWith(today.slice(0, 7))).reduce((sum, p)=>sum + p.amount, 0) - data.payment_refunds.filter((p)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone, new Date(p.created_at)).startsWith(today.slice(0, 7))).reduce((sum, p)=>sum + p.amount, 0);
    const expenses = data.expenses.filter((e)=>e.created_at && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone, new Date(e.created_at)).startsWith(today.slice(0, 7))).reduce((sum, e)=>sum + (e.amount ?? 0), 0);
    const outstanding = data.memberships.reduce((sum, t)=>sum + (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["balance"])(t, data.payments, data.payment_refunds), 0);
    const nextWeek = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shiftDay"])(today, 7);
    const latestEnds = data.memberships.reduce((result, term)=>{
        if (!result[term.member_id] || result[term.member_id] < term.ends) result[term.member_id] = term.ends;
        return result;
    }, {});
    const upcoming = data.members.filter((m)=>m.status === 'active' && latestEnds[m.id] >= today && latestEnds[m.id] <= nextWeek).sort((a, b)=>latestEnds[a.id].localeCompare(latestEnds[b.id]));
    const expired = data.members.filter((m)=>latestEnds[m.id] && latestEnds[m.id] < today).length;
    const admissions = data.members.filter((m)=>m.created_at && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone, new Date(m.created_at)).startsWith(today.slice(0, 7))).length;
    const todaySessions = data.training_sessions.filter((s)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone, new Date(s.starts_at)) === today);
    const metrics = role === 'trainer' ? [
        [
            'Assigned members',
            data.members.length,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"]
        ],
        [
            'Check-ins today',
            visits,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"]
        ],
        [
            "Today's sessions",
            todaySessions.length,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"]
        ]
    ] : [
        [
            'Total members',
            data.members.length,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"]
        ],
        [
            'Active memberships',
            active,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"]
        ],
        [
            'Check-ins today',
            visits,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"]
        ],
        [
            role === 'owner' ? 'Monthly revenue' : 'Outstanding fees',
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(role === 'owner' ? revenue : outstanding),
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__["CreditCard"]
        ]
    ];
    const history = Array.from({
        length: 7
    }, (_, i)=>{
        const date = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shiftDay"])(today, i - 6);
        return {
            day: date.slice(5),
            visits: data.attendance.filter((a)=>a.attendance_date === date).length
        };
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "metric-grid",
                children: metrics.map(([label, value, Icon])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        className: "panel metric",
                        children: [
                            typeof Icon !== 'string' && typeof Icon !== 'number' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                size: 21
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 201,
                                columnNumber: 189
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: String(label)
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 201,
                                columnNumber: 207
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: String(value)
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 201,
                                columnNumber: 229
                            }, this)
                        ]
                    }, String(label), true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 201,
                        columnNumber: 78
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 201,
                columnNumber: 12
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "dashboard-grid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: "Attendance trends",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Verified check-ins over the past 7 days"
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 202,
                                columnNumber: 68
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
                                fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "skeleton-panel",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "skeleton-line"
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 202,
                                        columnNumber: 166
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 202,
                                    columnNumber: 134
                                }, this),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AttendanceChart, {
                                    history: history
                                }, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 202,
                                    columnNumber: 206
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 202,
                                columnNumber: 114
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 202,
                        columnNumber: 35
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: role === 'owner' ? 'Monthly operating income' : role === 'trainer' ? 'Daily training timetable' : 'Recent attendance',
                        children: role === 'owner' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "listing",
                                    children: [
                                        "Today’s net receipts ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(collectedToday - refundedToday)
                                        }, void 0, false, {
                                            fileName: "[project]/src/Workspace.tsx",
                                            lineNumber: 204,
                                            columnNumber: 51
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 204,
                                    columnNumber: 7
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "listing",
                                    children: [
                                        "Monthly net receipts ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(revenue)
                                        }, void 0, false, {
                                            fileName: "[project]/src/Workspace.tsx",
                                            lineNumber: 204,
                                            columnNumber: 143
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 204,
                                    columnNumber: 99
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "listing",
                                    children: [
                                        "Monthly expenses ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(expenses)
                                        }, void 0, false, {
                                            fileName: "[project]/src/Workspace.tsx",
                                            lineNumber: 204,
                                            columnNumber: 210
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 204,
                                    columnNumber: 170
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "listing",
                                    children: [
                                        "Monthly profit (net operating income) ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(revenue - expenses)
                                        }, void 0, false, {
                                            fileName: "[project]/src/Workspace.tsx",
                                            lineNumber: 204,
                                            columnNumber: 299
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 204,
                                    columnNumber: 238
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Link"], {
                                    className: "text-link",
                                    to: href('reports'),
                                    children: [
                                        "View reports ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/src/Workspace.tsx",
                                            lineNumber: 204,
                                            columnNumber: 397
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 204,
                                    columnNumber: 335
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Workspace.tsx",
                            lineNumber: 203,
                            columnNumber: 158
                        }, this) : role === 'trainer' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                todaySessions.length ? [
                                    ...todaySessions
                                ].sort((a, b)=>a.starts_at.localeCompare(b.starts_at)).map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "listing",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    data.members.find((m)=>m.id === s.member_id)?.name ?? 'Member',
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                        children: [
                                                            s.note || 'Training session',
                                                            " · ",
                                                            s.status
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/Workspace.tsx",
                                                        lineNumber: 205,
                                                        columnNumber: 238
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 205,
                                                columnNumber: 172
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: new Intl.DateTimeFormat('en-IN', {
                                                    timeStyle: 'short',
                                                    timeZone: gym.timezone
                                                }).format(new Date(s.starts_at))
                                            }, void 0, false, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 205,
                                                columnNumber: 303
                                            }, this)
                                        ]
                                    }, s.id, true, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 205,
                                        columnNumber: 138
                                    }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "No training sessions scheduled today."
                                }, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 205,
                                    columnNumber: 432
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Link"], {
                                    className: "text-link",
                                    to: href('coaching'),
                                    children: [
                                        "Open coaching & timetable ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/src/Workspace.tsx",
                                            lineNumber: 205,
                                            columnNumber: 553
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 205,
                                    columnNumber: 477
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Workspace.tsx",
                            lineNumber: 205,
                            columnNumber: 32
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                data.attendance.length ? [
                                    ...data.attendance
                                ].sort((a, b)=>b.attendance_date.localeCompare(a.attendance_date)).slice(0, 5).map((a)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "listing",
                                        children: [
                                            data.members.find((m)=>m.id === a.member_id)?.name ?? 'Member',
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: a.attendance_date
                                            }, void 0, false, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 205,
                                                columnNumber: 824
                                            }, this)
                                        ]
                                    }, a.id, true, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 205,
                                        columnNumber: 726
                                    }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "No visits recorded."
                                }, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 205,
                                    columnNumber: 866
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Link"], {
                                    className: "text-link",
                                    to: href('attendance'),
                                    children: [
                                        "View attendance ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/src/Workspace.tsx",
                                            lineNumber: 205,
                                            columnNumber: 961
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 205,
                                    columnNumber: 893
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Workspace.tsx",
                            lineNumber: 205,
                            columnNumber: 591
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 203,
                        columnNumber: 5
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 202,
                columnNumber: 3
            }, this),
            role !== 'trainer' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "dashboard-grid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: "Upcoming renewals",
                        children: upcoming.length ? upcoming.slice(0, 7).map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "listing",
                                children: [
                                    m.name,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: latestEnds[m.id]
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 206,
                                        columnNumber: 183
                                    }, this)
                                ]
                            }, m.id, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 206,
                                columnNumber: 141
                            }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "No memberships expire in the next seven days."
                        }, void 0, false, {
                            fileName: "[project]/src/Workspace.tsx",
                            lineNumber: 206,
                            columnNumber: 224
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 206,
                        columnNumber: 60
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: "Membership snapshot",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "listing",
                                children: [
                                    "New members this month ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: admissions
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 207,
                                        columnNumber: 88
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 207,
                                columnNumber: 42
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "listing",
                                children: [
                                    "Expired memberships ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: expired
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 207,
                                        columnNumber: 154
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 207,
                                columnNumber: 111
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "listing",
                                children: [
                                    "Outstanding fees ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(outstanding)
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 207,
                                        columnNumber: 214
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 207,
                                columnNumber: 174
                            }, this),
                            role === 'owner' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "listing",
                                children: [
                                    "Trainer accounts ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: data.gym_users.filter((u)=>u.role === 'trainer').length
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 207,
                                        columnNumber: 306
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 207,
                                columnNumber: 266
                            }, this),
                            role === 'reception' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "listing",
                                        children: [
                                            "Today’s admissions ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: data.members.filter((m)=>m.created_at && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone, new Date(m.created_at)) === today).length
                                            }, void 0, false, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 207,
                                                columnNumber: 440
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 207,
                                        columnNumber: 398
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "listing",
                                        children: [
                                            "Today’s collected payments ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(collectedToday)
                                            }, void 0, false, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 207,
                                                columnNumber: 601
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 207,
                                        columnNumber: 551
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 207,
                                columnNumber: 396
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 207,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 206,
                columnNumber: 28
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Workspace.tsx",
        lineNumber: 201,
        columnNumber: 10
    }, this);
}
_c8 = Overview;
function MemberOverview(props) {
    const { data, memberId, gym, staffProfiles } = props;
    const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone);
    const term = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$RenewalCenter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["currentTerm"])(data.memberships.filter((t)=>t.member_id === memberId), today);
    const daysRemaining = term ? Math.max(0, Math.round((Date.parse(term.ends) - Date.parse(today)) / 86400000) + 1) : 0;
    const workout = data.coaching_plans.find((p)=>p.member_id === memberId && p.kind === 'workout');
    const member = data.members.find((m)=>m.id === memberId);
    const plan = data.plans.find((p)=>p.id === term?.plan_id);
    const diet = data.coaching_plans.find((p)=>p.member_id === memberId && p.kind === 'diet');
    const trainer = staffProfiles.find((s)=>s.user_id === member?.trainer_id);
    const status = member?.status === 'suspended' ? 'Suspended' : member?.status === 'archived' ? 'Archived' : !term ? 'No active membership' : term.ends < today ? 'Expired' : term.starts > today ? 'Scheduled' : term.ends === today ? 'Expires Today' : daysRemaining <= 8 ? 'Expiring Soon' : 'Active';
    const duration = term ? Math.round((Date.parse(term.ends) - Date.parse(term.starts)) / 86400000) + 1 : 1;
    const renewalPath = location.pathname.startsWith('/demo/') ? '/demo/member/renewals?gym=' + gym.slug : props.demo ? '/member/dashboard/renewals?demo=1' : '/member/renewals';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "dashboard-grid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "panel transformation-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Club$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ClubMark"], {
                                name: gym.name,
                                logo: props.logo
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 223,
                                columnNumber: 91
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Digital membership"
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 223,
                                columnNumber: 136
                            }, this),
                            member && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: member.name
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 223,
                                columnNumber: 174
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: status
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 223,
                                columnNumber: 197
                            }, this),
                            term && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    plan?.name,
                                    " · ",
                                    term.starts,
                                    " – ",
                                    term.ends,
                                    " · ",
                                    daysRemaining,
                                    " ",
                                    daysRemaining === 1 ? 'day' : 'days',
                                    " remaining"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 223,
                                columnNumber: 231
                            }, this),
                            memberId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    "Member ID ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                        children: memberId
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 223,
                                        columnNumber: 368
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 223,
                                columnNumber: 355
                            }, this),
                            member?.status === 'active' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Operations$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MemberCard"], {
                                gym: gym.id
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 223,
                                columnNumber: 426
                            }, this),
                            term && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("progress", {
                                        "aria-label": "Membership validity elapsed",
                                        max: duration,
                                        value: term.starts > today ? 0 : Math.max(0, duration - daysRemaining)
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 224,
                                        columnNumber: 14
                                    }, this),
                                    term.starts <= today && term.ends > today && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: [
                                            "Your membership expires in ",
                                            daysRemaining - 1,
                                            " ",
                                            daysRemaining === 2 ? 'day' : 'days',
                                            "."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 225,
                                        columnNumber: 45
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: [
                                            "Outstanding for this term ",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["balance"])(term, data.payments, data.payment_refunds))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 226,
                                        columnNumber: 7
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 224,
                                columnNumber: 12
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Link"], {
                                className: "text-link",
                                to: renewalPath,
                                children: [
                                    "Request Renewal ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 227,
                                        columnNumber: 66
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 227,
                                columnNumber: 5
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 223,
                        columnNumber: 44
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: "Training and nutrition",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: "Workout:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 227,
                                        columnNumber: 149
                                    }, this),
                                    " ",
                                    workout?.title ?? 'No workout assigned yet.'
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 227,
                                columnNumber: 146
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: "Diet plan:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 227,
                                        columnNumber: 218
                                    }, this),
                                    " ",
                                    diet?.title ?? 'No diet plan assigned yet.'
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 227,
                                columnNumber: 215
                            }, this),
                            member?.trainer_id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: "Assigned trainer:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 227,
                                        columnNumber: 311
                                    }, this),
                                    " ",
                                    trainer ? `${trainer.name} (${trainer.specialty})` : member.trainer_id
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 227,
                                columnNumber: 308
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 227,
                        columnNumber: 108
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 223,
                columnNumber: 12
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Operations$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Attendance"], {
                ...props,
                view: "progress"
            }, void 0, false, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 227,
                columnNumber: 427
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Workspace.tsx",
        lineNumber: 223,
        columnNumber: 10
    }, this);
}
_c9 = MemberOverview;
function Leaderboard({ data, gym, memberId, role, reload }) {
    _s1();
    const { rpc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"])();
    const [period, setPeriod] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('month');
    const [rows, setRows] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Leaderboard.useEffect": ()=>{
            let live = true;
            rpc('leaderboard', {
                g: gym.id,
                period
            }).then({
                "Leaderboard.useEffect": (result)=>{
                    if (live) setRows(result);
                }
            }["Leaderboard.useEffect"], {
                "Leaderboard.useEffect": (err)=>{
                    if (live) setError((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["message"])(err));
                }
            }["Leaderboard.useEffect"]);
            return ({
                "Leaderboard.useEffect": ()=>{
                    live = false;
                }
            })["Leaderboard.useEffect"];
        }
    }["Leaderboard.useEffect"], [
        rpc,
        gym.id,
        period
    ]);
    const ranking = rows;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
        title: "Verified attendance rankings",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "Period",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        value: period,
                        onChange: (e)=>{
                            setRows([]);
                            setError('');
                            setPeriod(e.target.value);
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "week",
                                children: "This week"
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 240,
                                columnNumber: 159
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "month",
                                children: "This month"
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 240,
                                columnNumber: 198
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "previous_month",
                                children: "Previous month"
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 240,
                                columnNumber: 239
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 240,
                        columnNumber: 67
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 240,
                columnNumber: 54
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "notice error",
                children: error
            }, void 0, false, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 241,
                columnNumber: 15
            }, this),
            ranking.length ? ranking.map((r, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "listing",
                    children: [
                        ranking.findIndex((row)=>row.score === r.score) + 1,
                        ". ",
                        r.display_name,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                            children: r.score
                        }, void 0, false, {
                            fileName: "[project]/src/Workspace.tsx",
                            lineNumber: 241,
                            columnNumber: 190
                        }, this)
                    ]
                }, i, true, {
                    fileName: "[project]/src/Workspace.tsx",
                    lineNumber: 241,
                    columnNumber: 94
                }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "No opted-in members have checked in this period."
            }, void 0, false, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 241,
                columnNumber: 214
            }, this),
            role === 'member' && memberId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                label: "Update participation",
                submit: async (v)=>{
                    await rpc('set_leaderboard', {
                        g: gym.id,
                        enabled: v.has('enabled')
                    });
                    await reload();
                    setRows(await rpc('leaderboard', {
                        g: gym.id,
                        period
                    }));
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    className: "checkbox",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "checkbox",
                            name: "enabled",
                            defaultChecked: data.members.find((m)=>m.id === memberId)?.leaderboard
                        }, void 0, false, {
                            fileName: "[project]/src/Workspace.tsx",
                            lineNumber: 243,
                            columnNumber: 35
                        }, this),
                        " Show my first name on the leaderboard"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/Workspace.tsx",
                    lineNumber: 243,
                    columnNumber: 7
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 242,
                columnNumber: 39
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Workspace.tsx",
        lineNumber: 240,
        columnNumber: 10
    }, this);
}
_s1(Leaderboard, "NUpeGBoZ47Cj7dQxOjgP/QAxolQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"]
    ];
});
_c10 = Leaderboard;
function Rewards({ data, gym, memberId, role, reload }) {
    _s2();
    const { db, rpc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"])();
    const owner = role === 'owner';
    const available = owner ? data.rewards : data.rewards.filter((r)=>r.active || data.reward_redemptions.some((d)=>d.reward_id === r.id && d.member_id === memberId));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "dashboard-grid",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Milestone rewards",
                children: available.length ? available.map((reward)=>{
                    const eligible = data.member_achievements.some((a)=>a.member_id === memberId && a.milestone === reward.milestone);
                    const redeemed = data.reward_redemptions.find((r)=>r.reward_id === reward.id && r.member_id === memberId);
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        className: "nested",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: reward.title
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 252,
                                columnNumber: 56
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: reward.description
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 252,
                                columnNumber: 79
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: [
                                    reward.milestone,
                                    "-day milestone · ",
                                    owner ? reward.active ? 'Active' : 'Inactive' : redeemed ? redeemed.fulfilled_at ? 'Fulfilled' : 'Requested' : eligible ? 'Eligible' : 'Locked'
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 252,
                                columnNumber: 106
                            }, this),
                            owner && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                                label: reward.active ? 'Set inactive' : 'Reactivate reward',
                                submit: async ()=>{
                                    const { error } = await db.from('rewards').update({
                                        active: !reward.active
                                    }).eq('gym_id', gym.id).eq('id', reward.id);
                                    if (error) throw error;
                                    await reload();
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {}, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 257,
                                    columnNumber: 10
                                }, this)
                            }, String(reward.active), false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 253,
                                columnNumber: 17
                            }, this),
                            !owner && reward.active && eligible && !redeemed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                                label: "Request reward",
                                submit: async ()=>{
                                    await rpc('redeem_reward', {
                                        g: gym.id,
                                        r: reward.id
                                    });
                                    await reload();
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {}, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 258,
                                    columnNumber: 185
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 258,
                                columnNumber: 60
                            }, this)
                        ]
                    }, reward.id, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 252,
                        columnNumber: 12
                    }, this);
                }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "No rewards are available."
                }, void 0, false, {
                    fileName: "[project]/src/Workspace.tsx",
                    lineNumber: 260,
                    columnNumber: 8
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 249,
                columnNumber: 42
            }, this),
            owner && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Create a reward",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                    label: "Create reward",
                    submit: async (v)=>{
                        const { error } = await db.from('rewards').insert({
                            gym_id: gym.id,
                            title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'title'),
                            description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'description'),
                            milestone: Number((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'milestone'))
                        });
                        if (error) throw error;
                        await reload();
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            children: [
                                "Reward title",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    name: "title",
                                    required: true,
                                    minLength: 2,
                                    maxLength: 120
                                }, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 265,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Workspace.tsx",
                            lineNumber: 265,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            children: [
                                "Description",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                    name: "description",
                                    required: true,
                                    minLength: 4,
                                    maxLength: 300
                                }, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 265,
                                    columnNumber: 111
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Workspace.tsx",
                            lineNumber: 265,
                            columnNumber: 93
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            children: [
                                "Milestone",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                    name: "milestone",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["milestones"].map(([days, name])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: days,
                                            children: [
                                                name,
                                                " · ",
                                                days,
                                                " days"
                                            ]
                                        }, days, true, {
                                            fileName: "[project]/src/Workspace.tsx",
                                            lineNumber: 266,
                                            columnNumber: 79
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 266,
                                    columnNumber: 21
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Workspace.tsx",
                            lineNumber: 266,
                            columnNumber: 5
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/Workspace.tsx",
                    lineNumber: 261,
                    columnNumber: 44
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 261,
                columnNumber: 13
            }, this),
            owner && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Redemptions",
                children: data.reward_redemptions.length ? data.reward_redemptions.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "nested",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: data.members.find((m)=>m.id === r.member_id)?.name
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 269,
                                columnNumber: 5
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: data.rewards.find((reward)=>reward.id === r.reward_id)?.title
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 269,
                                columnNumber: 64
                            }, this),
                            r.fulfilled_at ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Fulfilled"
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 270,
                                columnNumber: 23
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                                label: "Mark fulfilled",
                                submit: async ()=>{
                                    await rpc('fulfill_reward', {
                                        g: gym.id,
                                        r: r.id
                                    });
                                    await reload();
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {}, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 270,
                                    columnNumber: 171
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 270,
                                columnNumber: 50
                            }, this)
                        ]
                    }, r.id, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 268,
                        columnNumber: 107
                    }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "No redemption requests."
                }, void 0, false, {
                    fileName: "[project]/src/Workspace.tsx",
                    lineNumber: 271,
                    columnNumber: 13
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 268,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Workspace.tsx",
        lineNumber: 249,
        columnNumber: 10
    }, this);
}
_s2(Rewards, "m9/HKIsa/wzrzTNt4mIK+q4CPHI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"]
    ];
});
_c11 = Rewards;
function SettingsView({ gym, demo, data, reload, staffProfiles }) {
    _s3();
    const { db, rpc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"])();
    const [invite, setInvite] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [branchId, setBranchId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [demoPolicy, setDemoPolicy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const policy = demo ? demoPolicy : gym;
    const [policyError, setPolicyError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SettingsView.useEffect": ()=>{
            if (!demo || !db) return;
            let active = true;
            db.from('gyms').select('id,name,slug,timezone,renewal_offsets,renewal_whatsapp_template,block_expired_attendance').eq('id', gym.id).single().then({
                "SettingsView.useEffect": (result)=>{
                    if (!active) return;
                    if (result.error) setPolicyError((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["message"])(result.error));
                    else setDemoPolicy(result.data);
                }
            }["SettingsView.useEffect"]);
            return ({
                "SettingsView.useEffect": ()=>{
                    active = false;
                }
            })["SettingsView.useEffect"];
        }
    }["SettingsView.useEffect"], [
        db,
        demo,
        gym.id
    ]);
    const branch = data.branches.find((item)=>item.id === branchId);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "dashboard-grid",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Gym operations",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Timezone · ",
                            gym.timezone
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 291,
                        columnNumber: 72
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Branches · ",
                            data.branches.map((b)=>b.name).join(', ') || 'None'
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 291,
                        columnNumber: 104
                    }, this),
                    !demo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Joining page"
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 292,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Link"], {
                                to: '/join/' + gym.slug,
                                children: [
                                    location.origin,
                                    "/join/",
                                    gym.slug
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 292,
                                columnNumber: 36
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 292,
                        columnNumber: 15
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                        label: "Add branch",
                        submit: async (v)=>{
                            await rpc('add_branch', {
                                g: gym.id,
                                n: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'name')
                            });
                            await reload();
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            children: [
                                "New branch name",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    name: "name",
                                    minLength: 2,
                                    maxLength: 100,
                                    required: true
                                }, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 294,
                                    columnNumber: 29
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Workspace.tsx",
                            lineNumber: 294,
                            columnNumber: 7
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 293,
                        columnNumber: 6
                    }, this),
                    data.branches.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            "Edit branch",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                value: branchId,
                                onChange: (e)=>setBranchId(e.target.value),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "",
                                        children: "Select a branch"
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 295,
                                        columnNumber: 117
                                    }, this),
                                    data.branches.map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: b.id,
                                            children: b.name
                                        }, b.id, false, {
                                            fileName: "[project]/src/Workspace.tsx",
                                            lineNumber: 295,
                                            columnNumber: 180
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 295,
                                columnNumber: 50
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 295,
                        columnNumber: 32
                    }, this),
                    branch && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                        label: "Save branch details",
                        submit: async (v)=>{
                            await rpc('update_branch', {
                                g: gym.id,
                                b: branch.id,
                                n: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'name'),
                                address_text: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'address'),
                                phone_text: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'phone'),
                                opens_at: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'opens') || null,
                                closes_at: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'closes') || null
                            });
                            await reload();
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Branch name",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        name: "name",
                                        defaultValue: branch.name,
                                        minLength: 2,
                                        maxLength: 100,
                                        required: true
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 298,
                                        columnNumber: 26
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 298,
                                columnNumber: 8
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Address",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        name: "address",
                                        maxLength: 300,
                                        defaultValue: branch.address
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 299,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 299,
                                columnNumber: 7
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Phone",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        name: "phone",
                                        type: "tel",
                                        maxLength: 30,
                                        defaultValue: branch.phone
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 299,
                                        columnNumber: 110
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 299,
                                columnNumber: 98
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Opens",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        name: "opens",
                                        type: "time",
                                        defaultValue: branch.opens?.slice(0, 5)
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 300,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 300,
                                columnNumber: 7
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Closes",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        name: "closes",
                                        type: "time",
                                        defaultValue: branch.closes?.slice(0, 5)
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 300,
                                        columnNumber: 113
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 300,
                                columnNumber: 100
                            }, this)
                        ]
                    }, branch.id, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 296,
                        columnNumber: 16
                    }, this),
                    policyError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "notice error",
                        role: "alert",
                        children: policyError
                    }, void 0, false, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 301,
                        columnNumber: 18
                    }, this) : !policy ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        role: "status",
                        children: "Loading renewal settings…"
                    }, void 0, false, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 301,
                        columnNumber: 85
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                        label: "Save membership renewal policy",
                        submit: (v)=>rpc('configure_renewal_policy', {
                                g: gym.id,
                                offsets: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'offsets').split(',').map((s)=>s.trim()).filter(Boolean).map(Number),
                                template: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'template'),
                                block_expired: v.has('block')
                            }),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Reminder offsets in days",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        name: "offsets",
                                        defaultValue: (policy.renewal_offsets ?? [
                                            7,
                                            3,
                                            1,
                                            0,
                                            -3
                                        ]).join(', ')
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 303,
                                        columnNumber: 40
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 303,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Use positive days before expiry, 0 on the expiry date and negative days after expiry."
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 303,
                                columnNumber: 136
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "WhatsApp message template",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                        name: "template",
                                        required: true,
                                        minLength: 5,
                                        maxLength: 1200,
                                        defaultValue: policy.renewal_whatsapp_template || 'Hello [Member Name], your membership at [Gym Name] expires on [Expiry Date].'
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 304,
                                        columnNumber: 41
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 304,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "checkbox",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "checkbox",
                                        name: "block",
                                        defaultChecked: policy.block_expired_attendance !== false
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 305,
                                        columnNumber: 37
                                    }, this),
                                    " Block check-in after membership expiry"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 305,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 302,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                        label: "Add gym closure",
                        submit: async (v)=>{
                            const { error } = await db.from('gym_holidays').insert({
                                gym_id: gym.id,
                                starts: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'starts'),
                                ends: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'ends'),
                                reason: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'reason')
                            });
                            if (error) throw error;
                            await reload();
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Closure starts",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "date",
                                        name: "starts",
                                        required: true
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 311,
                                        columnNumber: 29
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 311,
                                columnNumber: 8
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Closure ends",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "date",
                                        name: "ends",
                                        required: true
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 311,
                                        columnNumber: 99
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 311,
                                columnNumber: 80
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Reason",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        name: "reason",
                                        required: true
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 311,
                                        columnNumber: 161
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 311,
                                columnNumber: 148
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 307,
                        columnNumber: 6
                    }, this),
                    data.gym_holidays.map((h)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "listing",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        h.reason,
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                            children: [
                                                h.starts,
                                                " – ",
                                                h.ends
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/Workspace.tsx",
                                            lineNumber: 312,
                                            columnNumber: 85
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 312,
                                    columnNumber: 69
                                }, this),
                                demo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "button secondary",
                                    "aria-label": `Delete closure ${h.reason}`,
                                    onClick: async ()=>{
                                        const { error } = await db.from('gym_holidays').delete().eq('gym_id', gym.id).eq('id', h.id);
                                        if (error) {
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pushToast"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["message"])(error), 'error');
                                            return;
                                        }
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pushToast"])('Demo closure removed.', 'info');
                                        await reload();
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                        size: 15
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 316,
                                        columnNumber: 8
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 312,
                                    columnNumber: 137
                                }, this)
                            ]
                        }, h.id, true, {
                            fileName: "[project]/src/Workspace.tsx",
                            lineNumber: 312,
                            columnNumber: 33
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 291,
                columnNumber: 42
            }, this),
            demo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Staff and trainers",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Fictional staff and trainers in this sample gym. Real invitation emails and WhatsApp alerts are disabled in demo mode."
                    }, void 0, false, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 317,
                        columnNumber: 47
                    }, this),
                    data.gym_users.filter((u)=>[
                            'owner',
                            'manager',
                            'reception',
                            'trainer'
                        ].includes(u.role)).map((staff)=>{
                        const profile = staffProfiles.find((s)=>s.user_id === staff.user_id);
                        const assigned = staff.role === 'trainer' ? data.members.filter((m)=>m.trainer_id === staff.user_id).length : 0;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                            className: "nested",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "actions",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: profile?.name ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["roles"][staff.role]
                                        }, void 0, false, {
                                            fileName: "[project]/src/Workspace.tsx",
                                            lineNumber: 322,
                                            columnNumber: 36
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `status ${staff.suspended_at ? 'suspended' : 'active'}`,
                                            children: staff.suspended_at ? 'Suspended' : 'Active'
                                        }, void 0, false, {
                                            fileName: "[project]/src/Workspace.tsx",
                                            lineNumber: 322,
                                            columnNumber: 79
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 322,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: [
                                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["roles"][staff.role],
                                        profile?.specialty ? ` · ${profile.specialty}` : '',
                                        staff.role === 'trainer' ? ` · ${assigned} assigned members` : ''
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 323,
                                    columnNumber: 11
                                }, this),
                                [
                                    'manager',
                                    'reception',
                                    'trainer'
                                ].includes(staff.role) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                                    label: staff.suspended_at ? 'Restore staff access' : 'Suspend staff access',
                                    submit: async ()=>{
                                        await rpc('set_staff_suspension', {
                                            g: gym.id,
                                            staff: staff.user_id,
                                            suspend: !staff.suspended_at
                                        });
                                        await reload();
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "checkbox",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "checkbox",
                                                required: true
                                            }, void 0, false, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 326,
                                                columnNumber: 42
                                            }, this),
                                            " Confirm access change for ",
                                            profile?.name ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["roles"][staff.role]
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 326,
                                        columnNumber: 14
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/Workspace.tsx",
                                    lineNumber: 324,
                                    columnNumber: 70
                                }, this)
                            ]
                        }, staff.user_id + String(staff.suspended_at), true, {
                            fileName: "[project]/src/Workspace.tsx",
                            lineNumber: 321,
                            columnNumber: 16
                        }, this);
                    })
                ]
            }, void 0, true, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 317,
                columnNumber: 13
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Staff and member invitations",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                        label: "Generate invitation",
                        success: "Invitation valid for 24 hours.",
                        submit: async (v)=>{
                            const role = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'role');
                            const code = await rpc('issue_activation', {
                                g: gym.id,
                                r: role,
                                e: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'email'),
                                m: role === 'member' ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'member') : null
                            });
                            setInvite(location.origin + '/join/' + gym.slug + '?code=' + code);
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Email",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        name: "email",
                                        type: "email",
                                        required: true
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 333,
                                        columnNumber: 20
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 333,
                                columnNumber: 8
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Role",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        name: "role",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "reception",
                                                children: "Receptionist"
                                            }, void 0, false, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 333,
                                                columnNumber: 102
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "manager",
                                                children: "Gym Manager"
                                            }, void 0, false, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 333,
                                                columnNumber: 149
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "trainer",
                                                children: "Trainer"
                                            }, void 0, false, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 333,
                                                columnNumber: 193
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "member",
                                                children: "Member"
                                            }, void 0, false, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 333,
                                                columnNumber: 233
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 333,
                                        columnNumber: 82
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 333,
                                columnNumber: 71
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Member record (for member invitations)",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        name: "member",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                children: "Select a record"
                                            }, void 0, false, {
                                                fileName: "[project]/src/Workspace.tsx",
                                                lineNumber: 333,
                                                columnNumber: 355
                                            }, this),
                                            data.members.filter((m)=>!m.user_id).map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: m.id,
                                                    children: m.name
                                                }, m.id, false, {
                                                    fileName: "[project]/src/Workspace.tsx",
                                                    lineNumber: 333,
                                                    columnNumber: 443
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 333,
                                        columnNumber: 333
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 333,
                                columnNumber: 288
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 329,
                        columnNumber: 60
                    }, this),
                    invite && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            "Share this link with the invited person",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                readOnly: true,
                                value: invite,
                                onFocus: (e)=>e.currentTarget.select()
                            }, void 0, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 334,
                                columnNumber: 62
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 334,
                        columnNumber: 16
                    }, this),
                    data.gym_users.filter((staff)=>[
                            'manager',
                            'reception',
                            'trainer'
                        ].includes(staff.role)).map((staff)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                            label: staff.suspended_at ? 'Restore staff access' : 'Suspend staff access',
                            submit: async ()=>{
                                await rpc('set_staff_suspension', {
                                    g: gym.id,
                                    staff: staff.user_id,
                                    suspend: !staff.suspended_at
                                });
                                await reload();
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "checkbox",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "checkbox",
                                        required: true
                                    }, void 0, false, {
                                        fileName: "[project]/src/Workspace.tsx",
                                        lineNumber: 337,
                                        columnNumber: 36
                                    }, this),
                                    " Confirm access change for ",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["roles"][staff.role],
                                    " ",
                                    staff.user_id
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 337,
                                columnNumber: 8
                            }, this)
                        }, staff.user_id + String(staff.suspended_at), false, {
                            fileName: "[project]/src/Workspace.tsx",
                            lineNumber: 335,
                            columnNumber: 102
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 329,
                columnNumber: 16
            }, this),
            !demo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "full-span",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Platform$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OwnerSupport"], {
                    gym: gym
                }, void 0, false, {
                    fileName: "[project]/src/Workspace.tsx",
                    lineNumber: 337,
                    columnNumber: 200
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 337,
                columnNumber: 173
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Workspace.tsx",
        lineNumber: 291,
        columnNumber: 10
    }, this);
}
_s3(SettingsView, "20S7UQ1gMuYOHXjj1r5MfJ0c3dw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"]
    ];
});
_c12 = SettingsView;
function SearchBox({ value, onChange, label }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        className: "search",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                size: 18
            }, void 0, false, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 340,
                columnNumber: 36
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                "aria-label": label,
                placeholder: label,
                value: value,
                onChange: (e)=>onChange(e.target.value)
            }, void 0, false, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 340,
                columnNumber: 55
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Workspace.tsx",
        lineNumber: 340,
        columnNumber: 10
    }, this);
}
_c13 = SearchBox;
function AchievementGrid({ unlocked }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "badge-grid",
        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["milestones"].map(([days, title])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: unlocked.includes(days) ? 'nested badge earned' : 'nested badge',
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"], {
                        size: 21
                    }, void 0, false, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 343,
                        columnNumber: 165
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 343,
                        columnNumber: 184
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: [
                            days,
                            " days · ",
                            unlocked.includes(days) ? 'Unlocked' : 'Locked'
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 343,
                        columnNumber: 198
                    }, this)
                ]
            }, days, true, {
                fileName: "[project]/src/Workspace.tsx",
                lineNumber: 343,
                columnNumber: 72
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/Workspace.tsx",
        lineNumber: 343,
        columnNumber: 10
    }, this);
}
_c14 = AchievementGrid;
function Table({ headers, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "table-scroll",
        tabIndex: 0,
        role: "region",
        "aria-label": headers.join(', '),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                        children: headers.map((h)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                scope: "col",
                                children: h
                            }, h, false, {
                                fileName: "[project]/src/Workspace.tsx",
                                lineNumber: 346,
                                columnNumber: 135
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/Workspace.tsx",
                        lineNumber: 346,
                        columnNumber: 113
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/Workspace.tsx",
                    lineNumber: 346,
                    columnNumber: 106
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                    children: children
                }, void 0, false, {
                    fileName: "[project]/src/Workspace.tsx",
                    lineNumber: 346,
                    columnNumber: 182
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/Workspace.tsx",
            lineNumber: 346,
            columnNumber: 99
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/Workspace.tsx",
        lineNumber: 346,
        columnNumber: 10
    }, this);
}
_c15 = Table;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11, _c12, _c13, _c14, _c15;
__turbopack_context__.k.register(_c, "Coaching");
__turbopack_context__.k.register(_c1, "Reports");
__turbopack_context__.k.register(_c2, "AttendanceChart");
__turbopack_context__.k.register(_c3, "ClubManagement");
__turbopack_context__.k.register(_c4, "ClubInbox");
__turbopack_context__.k.register(_c5, "DemoOffers");
__turbopack_context__.k.register(_c6, "CampaignManagement");
__turbopack_context__.k.register(_c7, "Workspace");
__turbopack_context__.k.register(_c8, "Overview");
__turbopack_context__.k.register(_c9, "MemberOverview");
__turbopack_context__.k.register(_c10, "Leaderboard");
__turbopack_context__.k.register(_c11, "Rewards");
__turbopack_context__.k.register(_c12, "SettingsView");
__turbopack_context__.k.register(_c13, "SearchBox");
__turbopack_context__.k.register(_c14, "AchievementGrid");
__turbopack_context__.k.register(_c15, "Table");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);

//# sourceMappingURL=src_Workspace_tsx_1lchglpjd17ay._.js.map