import "./style.css";
import { auth, db } from "./firebase.js";
import {
  onAuthStateChanged, signInWithEmailAndPassword, signOut, sendEmailVerification
} from "firebase/auth";
import {
  doc, getDoc, setDoc, serverTimestamp
} from "firebase/firestore";

const OWNER_EMAIL = "mahmadullahmd964@gmail.com";
const app = document.querySelector("#app");
// Message to show on the login screen after an automatic sign-out.
let pendingMessage = "";

function renderLogin(message = "") {
  app.innerHTML = `
    <main class="shell">
      <section class="panel login">
        <div class="mark">J</div>
        <p class="eyebrow">PRIVATE WORKSPACE</p>
        <h1>JARVIS</h1>
        <p class="muted">Sign in to your owner dashboard.</p>
        ${message ? `<p class="notice">${message}</p>` : ""}
        <form id="loginForm">
          <label>Email address<input id="email" type="email" autocomplete="username" required value="${OWNER_EMAIL}"></label>
          <label>Password<input id="password" type="password" autocomplete="current-password" required placeholder="Your Firebase password"></label>
          <button type="submit">Sign in</button>
        </form>
        <p class="tiny">Owner access is restricted to the configured Firebase account.</p>
      </section>
    </main>`;
  document.querySelector("#loginForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = document.querySelector("#email").value.trim().toLowerCase();
    const password = document.querySelector("#password").value;
    if (email !== OWNER_EMAIL) return renderLogin("This email is not authorized as the owner.");
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      renderLogin(error.message);
    }
  });
}

async function renderDashboard(user) {
  if (!user.emailVerified) {
    if ((user.email || "").toLowerCase() === OWNER_EMAIL) {
      try {
        await sendEmailVerification(user);
        pendingMessage = "A verification link was sent to your email. Open it, then sign in again. Check the spam folder too.";
      } catch (error) {
        pendingMessage = "Could not send the verification email: " + error.message;
      }
    } else {
      pendingMessage = "Access denied: this account is not the configured owner.";
    }
    return signOut(auth);
  }
  if ((user.email || "").toLowerCase() !== OWNER_EMAIL) {
    pendingMessage = "Access denied: this account is not the configured owner.";
    return signOut(auth);
  }

  const profileRef = doc(db, "owner", user.uid, "private", "profile");
  let profile = {};
  try {
    const snap = await getDoc(profileRef);
    if (snap.exists()) profile = snap.data();
    else {
      await setDoc(profileRef, {
        ownerEmail: OWNER_EMAIL,
        assistantLanguage: "Bengali or English",
        createdAt: serverTimestamp()
      });
    }
  } catch (error) {
    app.innerHTML = `<main class="shell"><section class="panel"><h1>Firestore setup needed</h1><p>${error.message}</p><p>Publish the included firestore.rules and check your Firebase configuration.</p><button id="logout">Sign out</button></section></main>`;
    document.querySelector("#logout").onclick = () => signOut(auth);
    return;
  }

  app.innerHTML = `
    <main class="shell">
      <header class="topbar"><div><div class="eyebrow">OWNER WORKSPACE</div><h1>JARVIS</h1></div><button class="secondary" id="logout">Sign out</button></header>
      <section class="welcome panel">
        <p class="eyebrow">AUTHENTICATED OWNER</p>
        <h2>Welcome back.</h2>
        <p class="muted">${OWNER_EMAIL}</p>
        <span class="status">Owner access verified</span>
      </section>
      <section class="grid">
        <article class="panel"><p class="eyebrow">YOUTUBE</p><h3>@f_darklin</h3><a href="https://youtube.com/@f_darklin" target="_blank" rel="noreferrer">Open channel ↗</a></article>
        <article class="panel"><p class="eyebrow">FACEBOOK</p><h3>Facebook Page</h3><a href="https://www.facebook.com/share/1APE561xZv/" target="_blank" rel="noreferrer">Open page ↗</a></article>
        <article class="panel"><p class="eyebrow">INSTAGRAM</p><h3>@the_biologyfacts</h3><a href="https://www.instagram.com/the_biologyfacts/" target="_blank" rel="noreferrer">Open profile ↗</a></article>
      </section>
      <section class="panel">
        <p class="eyebrow">ASSISTANT</p><h2>Content command center</h2>
        <p class="muted">The Firebase owner login and private Firestore profile are connected. Social analytics, AI generation, and publishing integrations can be added next.</p>
        <div class="info"><strong>Assistant language</strong><span>${profile.assistantLanguage || "Bengali or English"}</span></div>
        <div class="info"><strong>Workspace</strong><span>Single owner · Private</span></div>
      </section>
      <p class="footer">JARVIS · Private owner panel</p>
    </main>`;
  document.querySelector("#logout").onclick = () => signOut(auth);
}

onAuthStateChanged(auth, (user) => {
  if (user) renderDashboard(user);
  else {
    renderLogin(pendingMessage);
    pendingMessage = "";
  }
});
