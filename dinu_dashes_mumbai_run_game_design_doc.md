# 🦖💛 DINU DASHES — MUMBAI RUN

A personalized 2D endless runner game built as a heartfelt, playful experience for Nandini.

This document is a **complete in-depth game design plan** intended to be used directly in **VS Code / Cloud Code** as a reference while building the game.

---

## 1. Core Vision

**Genre:** 2D Endless Runner (Side-Scrolling)  
**Direction:** Left → Right  
**Tone:** Cute, playful, encouraging, romantic  
**Goal:** Create a simple but emotionally rich game that feels personal and motivating rather than competitive.

> Simple mechanics, high emotional impact.

---

## 2. Core Gameplay Mechanics

### Controls
- **Space / Tap** → Jump
- *(Optional later)* **Down Arrow** → Slide

### Basic Loop
1. Game starts in idle state
2. Player presses jump to begin
3. Dinu runs automatically
4. Obstacles spawn from the right
5. Player avoids obstacles by jumping
6. Distance increases continuously
7. Speed gradually increases
8. Game ends on collision

---

## 3. Character Design — Dinu

### Style
- Playful girl character
- Chibi / cute cartoon proportions
- Expressive face (eyes + mouth do most of the work)
- Outfit ideas: hoodie, ponytail, sneakers

### Required Animations (Minimal)
| Animation | Frames | Description |
|---------|--------|-------------|
| Idle | 2 | Gentle bounce + blink |
| Run | 4 | Bouncy run, hair movement |
| Jump | 2 | Arms up, happy face |
| Celebrate | 2 | Fist pump / sparkle |
| Tired (Game Over) | 1 | Sitting / pout |

---

## 4. Distance System & Progress Bar

### Distance Logic
- Distance increases based on time and speed
- Displayed in **meters (m)**

Example:
```
Distance: 1420 m
```

### Progress Bar (Top of Screen)
- Represents the **entire Mumbai route**
- Segmented by major locations
- Visually fills as distance increases

Example:
```
[Dadar ▓▓▓▓▓░░░░░░░░░░░░░░░░ Colaba]
```

Each segment triggers:
- Location name popup
- Background change
- Motivational emote

---

## 5. Mumbai Route Progression (Fixed Order)

The game represents a continuous run through Mumbai from **Dadar to Colaba**.

### Route Order & Checkpoints

1. Dadar (Start)
2. Prabhadevi
3. Worli
4. Haji Ali
5. Pedder Road
6. Tardeo
7. Kemps Corner
8. Nepean Sea Road
9. Malabar Hill
10. Marine Drive
11. Nariman Point
12. Colaba (Near-impossible endgame)

> Locations are **distance-based milestones**, not separate levels.

---

## 6. Difficulty & Speed Scaling (Very Important)

### Design Philosophy
- Early game should feel **welcoming and achievable**
- Mid-game should feel **challenging but fair**
- End-game should feel **overwhelming and nearly impossible**

### Difficulty Curve

| Location | Difficulty | Notes |
|--------|-----------|------|
| Dadar → Worli | Easy | Most players reach here |
| Worli → Haji Ali | Medium | Requires focus |
| Pedder Road → Tardeo | Medium–Hard | Reasonably achievable |
| Tardeo → Kemps Corner | Hard | Many players stop here |
| Nepean Sea Road onward | Very Hard | For skilled / lucky runs |
| Colaba | Near Impossible | Prestige / bragging rights |

### Scaling Methods
- Gradually increase run speed
- Decrease obstacle gaps
- Introduce faster obstacle movement
- Combine obstacle patterns

---

## 7. Location Visual Design

Each location uses **simple visual changes**:
- Background color shift
- 1–2 landmark silhouettes
- Text label on entry

Examples:
- Haji Ali → Sea + mosque silhouette
- Marine Drive → Curved road + skyline
- Malabar Hill → Greenery + elevation illusion

Flat vector shapes are sufficient — realism is not required.

---

## 8. Seasons System (Global Visual Layer)

Seasons change **independently of location** to keep visuals fresh.

### Seasons

| Season | Visual Effect |
|------|--------------|
| Spring | Bright colors, flowers |
| Summer | Warm tint, heat feel |
| Monsoon | Rain particles, puddles |
| Winter | Cool tint, soft fog |

### Implementation
- Color overlay
- Particle system (rain / leaves)
- Optional soft ambient sound

---

## 9. Emotes & Motivational Text

### Location-Based Messages
- "You’ve reached Dadar 💛"
- "Welcome to Marine Drive 🌊"
- "Colaba vibes unlocked ✨"

### Gameplay-Based Messages
- "Let’s go Dinu!!"
- "Clean jump 😎"
- "You can do this 💪"

### Personal Messages
- "Nandini is the best 💕"
- "So proud of you 🥹"
- "Keep shining ✨"

Text appears as floating pop-ups with fade + slight bounce.

---

## 10. Obstacles & Collectibles

### Obstacles (Mumbai-Life Inspired)
- Traffic cones
- Puddles
- Coffee spills
- Stress monsters

### Collectibles
- Hearts 💖 (score bonus)
- Stars ✨ (visual reward)
- Landmark icons 🏙️

Collectibles **never punish**, only reward.

---

## 11. Game End State

Instead of "Game Over":

> "Dinu needs a breather 💛"

Options:
- Run Again
- Restart from Dadar

Tone should always remain gentle and encouraging.

---

## 12. Technical Scope

### Tech Stack
- HTML
- CSS
- JavaScript
- Canvas API

### Constraints
- No login
- No leaderboard
- No backend
- Fully local & browser-based

---

## 13. Development Roadmap

### Phase 1 — Core Mechanics
- Canvas setup
- Gravity & jump
- Ground & collision
- Distance counter

### Phase 2 — Mumbai Journey
- Location checkpoints
- Progress bar
- Background swaps

### Phase 3 — Personality Layer
- Character animations
- Emotes & text popups
- Collectibles

### Phase 4 — Polish
- Seasons
- Particle effects
- Audio (optional)

---

## 14. Final Design Rule

> This game is not about winning.
> It’s about going as far as you can — and feeling encouraged the entire way.

Colaba is not meant to be fair.
Reaching it should feel legendary.

---

**End of Design Document**

