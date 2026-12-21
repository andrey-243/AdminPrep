// AdminPrep coach: checked facts sent to the AI coach with every message (not shown in the app).
// One line each, in English (Salesforce names stay in English). Only facts already in the topic sheets
// or checked against Salesforce documentation on 2026-12-21. Loaded after app-data.js.
window.ADMINPREP_DATA.coachFacts = [
  "A User record cannot be deleted. Deactivate it (login blocked, license released) or Freeze it (login blocked at once, license kept).",
  "A user has exactly one Profile. Permission Sets and Permission Set Groups add permissions; muting only works inside a Permission Set Group.",
  "Sharing (role hierarchy, sharing rules, manual sharing) can only open record access beyond the OWD, never restrict it below the OWD.",
  "Profile Login IP Ranges deny logins from outside the ranges. Network Access trusted IP ranges block nothing: they only skip the identity verification challenge.",
  "Login Hours: when they end, the user can stay on the current page, but any further action logs them out.",
  "Setup Audit Trail: the page shows the 20 most recent Setup changes; the download covers the last 180 days.",
  "Sandbox refresh interval (minimum wait between two refreshes): Developer 1 day, Developer Pro 1 day, Partial Copy 5 days, Full 29 days.",
  "Developer and Developer Pro sandboxes copy metadata only; Partial Copy copies metadata plus a sample of data chosen by a sandbox template (up to 10,000 records per object); Full copies all data.",
  "A custom object can have up to 2 master-detail relationships. Roll-up summary fields need a master-detail relationship (plus a few standard rollups such as Opportunity amounts on Account).",
  "Custom fields per object: 800 in Unlimited and Performance Edition, 500 in Enterprise Edition.",
  "Field History Tracking: up to 20 fields per object; history is kept 18 months in the app (24 months through the API).",
  "Schema Builder cannot create Geolocation fields.",
  "Recycle Bin: deleted records stay 15 days, then are permanently deleted. Hard Delete (Data Loader) skips the Recycle Bin.",
  "Data Import Wizard: up to 50,000 records at a time, for supported standard objects and custom objects. Data Loader: up to 5 million records, for objects supported by the API.",
  "Data Export Service: weekly export (every 7 days) in Enterprise, Performance and Unlimited Edition, every 29 days in other editions; files can be downloaded for 48 hours; the Recycle Bin is not included.",
  "Dynamic dashboards (run as the logged-in user) cannot have a scheduled refresh and cannot be subscribed to.",
  "Lead conversion creates or matches an Account and a Contact; creating an Opportunity is optional.",
  "Before-save record-triggered flows run before Apex before triggers and can only update the triggering record; after-save flows run once the record is saved (its Id is available) and can act on related records.",
  "Workflow Rules and Process Builder are legacy: new automation is built in Flow."
];
