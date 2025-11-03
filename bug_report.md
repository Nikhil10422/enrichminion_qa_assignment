# Bug Report

## BUG-EX-001

**Title:** Signup returns ambiguous error on duplicate email
**Severity:** High
**Steps:**

1. Open Sign Up
2. Use an email already registered
3. Submit
   **Expected:** Friendly message "Email already exists"
   **Actual:** Generic "Something went wrong"
   **Evidence:** \[attach network HAR, screenshot]
   **RCA:** Backend returns raw DB error; frontend shows generic message -> Backend fix + Frontend mapping

## BUG-EX-002

**Title:** Enrichment upload 500 on valid CSV
**Severity:** Critical
**Steps:**

1. Login
2. Upload Test\_File.csv
3. Start Enrichment
   **Expected:** Job queued
   **Actual:** 500 returned
   **Evidence:** network log
   **RCA:** Backend processing throws unhandled exception

## BUG-EX-003

**Title:** Verification bulk export missing email field in some rows
**Severity:** Medium
**Steps:**

1. Run bulk verification for 10 emails
2. Download results
   **Expected:** Each row contains email,status,mx,disposable
   **Actual:** Some rows missing email key
   **RCA:** Backend aggregation bug

# 

