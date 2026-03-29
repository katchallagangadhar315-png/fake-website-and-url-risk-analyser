function analyzeURL() {
  const url = document.getElementById("urlInput").value.trim();
  let score = 0;
  let findings = [];

  if (!url.includes("http") || !url.includes(".com")) {
    document.getElementById("result").innerHTML = `
      <h3>❌ Invalid Input</h3>
      <p><strong>Message:</strong> This is not a valid URL</p>
      <p><strong>Reason:</strong> URL must contain "http" and ".com"</p>
      <h4>✅ Solution:</h4>
      <p>Enter a valid URL like: https://example.com</p>
    `;
    return;
  }

  if (url.includes("g00gle") || url.includes("paypa1")) {
    score += 30;
    findings.push("Possible typo-squatting (fake domain)");
  }

  if (url.match(/\.(xyz|top|tk|ml)/)) {
    score += 20;
    findings.push("Suspicious domain extension");
  }

  if (url.split(".").length > 3) {
    score += 15;
    findings.push("Too many subdomains (phishing trick)");
  }

  if (!url.startsWith("https://")) {
    score += 25;
    findings.push("Not using HTTPS (data not secure)");
  }

  if (url.length > 75) {
    score += 10;
    findings.push("URL is too long (possible hiding attack)");
  }

  if (url.includes("@") || url.includes("-")) {
    score += 10;
    findings.push("Suspicious characters in URL");
  }

  let risk = "Safe";
  if (score > 60) risk = "Malicious";
  else if (score > 30) risk = "Suspicious";

  let explanation = "";
  if (risk === "Malicious") {
    explanation = "This URL shows strong signs of phishing or a fake website.";
  } else if (risk === "Suspicious") {
    explanation = "This URL has some risky patterns. It may not be safe.";
  } else {
    explanation = "This URL looks safe, but always verify before trusting.";
  }

  let solution = "";
  if (risk === "Malicious") {
    solution = "Do NOT visit this site. Avoid entering any personal data.";
  } else if (risk === "Suspicious") {
    solution = "Double-check the website and avoid sensitive actions.";
  } else {
    solution = "You can proceed, but stay cautious.";
  }

  document.getElementById("result").innerHTML = `
    <h3>🔍 Analysis Result</h3>
    <p><strong>URL:</strong> ${url}</p>
    <p><strong>Risk Level:</strong> ${risk}</p>
    <p><strong>Score:</strong> ${score}/100</p>

    <h4>📊 Why this URL is risky:</h4>
    <ul>
      ${findings.map(f => `<li>${f}</li>`).join("")}
    </ul>

    <h4>🧠 Explanation:</h4>
    <p>${explanation}</p>

    <h4>🛡️ Solution:</h4>
    <p>${solution}</p>
  `;
}
