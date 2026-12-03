export function searchInTitleAndDescription(searchTerm, analyses) {
  const lowerSearchTerm = searchTerm.toLowerCase();
  if (!lowerSearchTerm) {
    return analyses;
  }
  return analyses.filter((analysis) => {
    const tagsMatch = analysis.tags.some((tag) =>
      tag.label.toLowerCase().includes(lowerSearchTerm),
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

export function formatDate(iso, month = "short") {
  return new Date(iso).toLocaleDateString("en-US", {
    month: month,
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function validateformData(formData, { requiredNames = false } = {}) {
  const errors = {};

  if (requiredNames) {
    const firstName = formData.firstName?.trim();
    if (!firstName) {
      errors.firstName = "First name is required";
    }else if (firstName.length < 2) {
      errors.firstName = "First name must be at least 2 characters long";
    }

    const lastName = formData.lastName?.trim();
    if (!lastName) {
      errors.lastName = "Last name is required";
    }else if (lastName.length < 2) {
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
  if (!password) {
    errors.password = "Password is required";
  } else if (password.length < 6) {
    errors.password = "Password must be at least 6 characters long";
  }

  return errors;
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
