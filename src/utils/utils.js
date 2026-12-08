import strengthsIcon from "../assets/svg/05-history/strengths-weaknesses-badge.svg";
import resumeReviewIcon from "../assets/svg/05-history/resume-review-badge.svg";
import interviewIcon from "../assets/svg/05-history/interview-preparation-badge.svg";

export function searchInTitleDescriptionTags(searchTerm, analyses) {
  const lowerSearchTerm = searchTerm.toLowerCase();
  if (!lowerSearchTerm) {
    return analyses;
  }
  return analyses.filter((analysis) => {
    const tagsMatch = analysis.tags.some((tag) =>
      tag.toLowerCase().includes(lowerSearchTerm),
    );
    const titleMatch = analysis.title.toLowerCase().includes(lowerSearchTerm);
    const descriptionMatch = analysis.description
      .toLowerCase()
      .includes(lowerSearchTerm);
    return titleMatch || descriptionMatch || tagsMatch;
  });
}

export function orderAnalysesByDate(analyses, order) {
  const copyAnalyses = [...analyses];
  return copyAnalyses.sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return order === "asc" ? dateA - dateB : dateB - dateA;
  });
}

export function formatDate(value, month = "short") {
  if (!value) return "";

  let date;
  if (typeof value.toDate === "function") {
    date = value.toDate(); // Firestore Timestamp
  } else if (typeof value.seconds === "number") {
    date = new Date(value.seconds * 1000); // plain { seconds, nanoseconds } object
  } else if (typeof value === "number") {
    date = new Date(value * 1000); // seconds
  } else {
    date = new Date(value); // ISO string or Date
  }

  return date.toLocaleDateString("en-US", {
    month: month,
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function validateformData(
  formData,
  { requiredNames = false, requiredConfirm = false } = {},
) {
  const errors = {};

  if (requiredNames) {
    const firstName = formData.firstName?.trim();
    if (!firstName) {
      errors.firstName = "First name is required";
    } else if (firstName.length < 2) {
      errors.firstName = "First name must be at least 2 characters long";
    }

    const lastName = formData.lastName?.trim();
    if (!lastName) {
      errors.lastName = "Last name is required";
    } else if (lastName.length < 2) {
      errors.lastName = "Last name must be at least 2 characters long";
    }
  }

  const email = formData.email?.trim();

  if (!email) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Invalid email format";
  }

  const password = formData.password;
  if (requiredConfirm) {
    const passwordConfirm = formData.passwordConfirm;
    if (!passwordConfirm) {
      errors.passwordConfirm = "Confirm Password is required";
    } else if (password !== passwordConfirm) {
      errors.passwordConfirm = "Password must match Confirm Password";
    }
  }

  if (!password) {
    errors.password = "Password is required";
  } else if (password.length < 6) {
    errors.password = "Password must be at least 6 characters long";
  }

  return errors;
}

export function validateAnalysis(analysis) {
  const errors = {};

  if (
    !analysis.title ||
    analysis.title.trim() === "" ||
    analysis.title.length > 60
  ) {
    errors.title = "Title is required and must be at most 60 characters long";
  }

  if (analysis.description.length > 120) {
    errors.description = "Description must be at most 120 characters long";
  }

  if (!analysis.resumeText || analysis.resumeText.trim() === "") {
    errors.resumeText = "Resume text is required";
  }

  return errors;
}

export function addIconToAnalysis(analysis) {
  const typeToIconMap = {
    "resume-review": resumeReviewIcon,
    "strengths-weaknesses": strengthsIcon,
    "interview-preparation": interviewIcon,
  };

  const analysesWithIcons = analysis.map((item) => ({
    ...item,
    icon: typeToIconMap[item.type] || null,
  }));

  return analysesWithIcons;
}

export function getAuthErrorMessage(err) {
  switch (err?.code) {
    case "auth/email-already-in-use":
      return "An account with this email already exists.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/weak-password":
      return "Password must be at least 6 characters.";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Incorrect email or password.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a moment and try again.";
    case "auth/account-exists-with-different-credential":
      return "This email is registered with a password. Log in with email instead.";
    case "auth/network-request-failed":
      return "Network error. Check your connection.";
    case "auth/missing-email":
      return "Please enter your email address.";
    default:
      return "Something went wrong. Please try again.";
  }
}
