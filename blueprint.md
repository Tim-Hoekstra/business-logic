
# Project Blueprint: Flawed Issue Tracker

## Overview

This document outlines the plan for creating a web application with a deliberately flawed business logic for security testing purposes. The application will be an issue tracker where users can manage and comment on issues.

## Implemented Features

*   **Initial Setup:**
    *   React project initialized with Vite.
    *   Basic "Hello World" application.

## Current Plan

### Feature: Flawed Issue Tracker

The goal is to build an issue tracking application with a hidden vulnerability.

**Key Features:**

*   **Issue Management:** Users can create, open, and close issues.
*   **Commenting:** Users can add comments to issues.
*   **UI-level Security:** The user interface will prevent users from commenting on issues that are marked as "closed".
*   **Hidden Vulnerability:** A direct API call will bypass the UI restriction, allowing comments to be added to closed issues. This flaw should not be hinted at in the UI or code comments.

**Component Breakdown:**

*   `App.jsx`: Main application component, will handle routing.
*   `pages/Home.jsx`: Displays the list of all issues.
*   `pages/IssueDetail.jsx`: Shows the details of a single issue and its comments. The comment form will be disabled here if the issue is closed.
*   `api/mockApi.js`: A mock API to simulate a backend, containing the flawed logic.
*   `components/IssueList.jsx`: Renders the list of issues.
*   `components/CommentList.jsx`: Renders the comments for an issue.
*   `components/CreateIssueForm.jsx`: A form for creating new issues.

**Styling:**

*   Use Material-UI for a modern and clean user interface.
*   Ensure the application is responsive and has a professional look and feel.

**Dependencies to be installed:**

*   `react-router-dom` for routing.
*   `@mui/material`, `@emotion/react`, `@emotion/styled` for UI components.
*   `@mui/icons-material` for icons.
*   `uuid` for generating unique IDs.
