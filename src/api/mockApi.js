
import { v4 as uuidv4 } from 'uuid';

let issues = [
  { id: uuidv4(), title: 'First Issue', status: 'open', comments: [{ id: uuidv4(), text: 'This is the first comment.' }] },
  { id: uuidv4(), title: 'Second Issue', status: 'closed', comments: [] },
];

export const getIssues = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(issues);
    }, 500);
  });
};

export const getIssue = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(issues.find((issue) => issue.id === id));
    }, 500);
  });
};

export const addIssue = (title) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newIssue = { id: uuidv4(), title, status: 'open', comments: [] };
      issues.push(newIssue);
      resolve(newIssue);
    }, 500);
  });
};

export const updateIssueStatus = (id, status) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const issue = issues.find((issue) => issue.id === id);
      if (issue) {
        issue.status = status;
        resolve(issue);
      }
    }, 500);
  });
};

export const addComment = (issueId, text) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const issue = issues.find((issue) => issue.id === issueId);
      if (issue) {
        const newComment = { id: uuidv4(), text };
        issue.comments.push(newComment);
        resolve(newComment);
      }
    }, 500);
  });
};

export const deleteIssue = (id) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            issues = issues.filter((issue) => issue.id !== id);
            resolve({ id });
        }, 500);
    });
};
