// Audio Module - Sound effects and music using Web Audio API

export class AudioManager {
    constructor() {
        this.context = null;
        this.masterGain = null;
        this.musicGain = null;
        this.sfxGain = null;
        this.isMuted = false;
        this.isInitialized = false;
        this.musicPlaying = false;
        this.musicOscillators = [];
    }

    init() {
        if (this.isInitialized) return;

        try {
            this.context = new (window.AudioContext || window.webkitAudioContext)();

            // Master gain
            this.masterGain = this.context.createGain();
            this.masterGain.gain.value = 0.5;
            this.masterGain.connect(this.context.destination);

            // Music gain
            this.musicGain = this.context.createGain();
            this.musicGain.gain.value = 0.3;
            this.musicGain.connect(this.masterGain);

            // SFX gain
            this.sfxGain = this.context.createGain();
            this.sfxGain.gain.value = 0.6;
            this.sfxGain.connect(this.masterGain);

            this.isInitialized = true;
        } catch (e) {
            console.log('Web Audio not supported');
        }
    }

    resume() {
        if (this.context && this.context.state === 'suspended') {
            this.context.resume();
        }
    }

    playJump() {
        if (!this.isInitialized || this.isMuted) return;

        const osc = this.context.createOscillator();
        const gain = this.context.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, this.context.currentTime);
        osc.frequency.exponentialRampToValueAtTime(600, this.context.currentTime + 0.1);

        gain.gain.setValueAtTime(0.3, this.context.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.15);

        osc.connect(gain);
        gain.connect(this.sfxGain);

        osc.start(this.context.currentTime);
        osc.stop(this.context.currentTime + 0.15);
    }

    playCollect() {
        if (!this.isInitialized || this.isMuted) return;

        const notes = [523, 659, 784]; // C5, E5, G5 - happy chord
        const startTime = this.context.currentTime;

        notes.forEach((freq, i) => {
            const osc = this.context.createOscillator();
            const gain = this.context.createGain();

            osc.type = 'sine';
            osc.frequency.value = freq;

            gain.gain.setValueAtTime(0, startTime + i * 0.05);
            gain.gain.linearRampToValueAtTime(0.2, startTime + i * 0.05 + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.01, startTime + i * 0.05 + 0.2);

            osc.connect(gain);
            gain.connect(this.sfxGain);

            osc.start(startTime + i * 0.05);
            osc.stop(startTime + i * 0.05 + 0.25);
        });
    }

    playLocationReached() {
        if (!this.isInitialized || this.isMuted) return;

        // EPIC VICTORY FANFARE!
        const startTime = this.context.currentTime;

        // Triumphant ascending notes
        const fanfareNotes = [
            { freq: 392, time: 0, duration: 0.15 },      // G4
            { freq: 523, time: 0.1, duration: 0.15 },    // C5
            { freq: 659, time: 0.2, duration: 0.15 },    // E5
            { freq: 784, time: 0.3, duration: 0.4 },     // G5 (hold)
            { freq: 880, time: 0.5, duration: 0.5 },     // A5 (triumphant peak!)
        ];

        fanfareNotes.forEach(note => {
            // Main tone
            const osc = this.context.createOscillator();
            const gain = this.context.createGain();

            osc.type = 'square';
            osc.frequency.value = note.freq;

            gain.gain.setValueAtTime(0, startTime + note.time);
            gain.gain.linearRampToValueAtTime(0.25, startTime + note.time + 0.02);
            gain.gain.setValueAtTime(0.2, startTime + note.time + note.duration * 0.7);
            gain.gain.exponentialRampToValueAtTime(0.01, startTime + note.time + note.duration);

            osc.connect(gain);
            gain.connect(this.sfxGain);

            osc.start(startTime + note.time);
            osc.stop(startTime + note.time + note.duration + 0.1);

            // Harmony (fifth above for richness)
            const osc2 = this.context.createOscillator();
            const gain2 = this.context.createGain();

            osc2.type = 'triangle';
            osc2.frequency.value = note.freq * 1.5; // Perfect fifth

            gain2.gain.setValueAtTime(0, startTime + note.time);
            gain2.gain.linearRampToValueAtTime(0.1, startTime + note.time + 0.02);
            gain2.gain.exponentialRampToValueAtTime(0.01, startTime + note.time + note.duration);

            osc2.connect(gain2);
            gain2.connect(this.sfxGain);

            osc2.start(startTime + note.time);
            osc2.stop(startTime + note.time + note.duration + 0.1);
        });

        // Add a sparkle/shimmer effect at the end
        for (let i = 0; i < 5; i++) {
            const sparkleOsc = this.context.createOscillator();
            const sparkleGain = this.context.createGain();

            sparkleOsc.type = 'sine';
            sparkleOsc.frequency.value = 1500 + i * 200;

            const sparkleTime = startTime + 0.6 + i * 0.05;
            sparkleGain.gain.setValueAtTime(0, sparkleTime);
            sparkleGain.gain.linearRampToValueAtTime(0.08, sparkleTime + 0.02);
            sparkleGain.gain.exponentialRampToValueAtTime(0.001, sparkleTime + 0.15);

            sparkleOsc.connect(sparkleGain);
            sparkleGain.connect(this.sfxGain);

            sparkleOsc.start(sparkleTime);
            sparkleOsc.stop(sparkleTime + 0.2);
        }
    }

    playGameOver() {
        if (!this.isInitialized || this.isMuted) return;

        // Gentle descending tone
        const osc = this.context.createOscillator();
        const gain = this.context.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, this.context.currentTime);
        osc.frequency.exponentialRampToValueAtTime(220, this.context.currentTime + 0.5);

        gain.gain.setValueAtTime(0.2, this.context.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.6);

        osc.connect(gain);
        gain.connect(this.sfxGain);

        osc.start(this.context.currentTime);
        osc.stop(this.context.currentTime + 0.6);
    }

    startMusic() {
        if (!this.isInitialized || this.musicPlaying || this.isMuted) return;

        this.musicPlaying = true;
        this.playMusicLoop();
    }

    playMusicLoop() {
        if (!this.musicPlaying || this.isMuted) return;

        // Simple ambient loop - arpeggiated chord progression
        const chords = [
            [261, 329, 392], // C major
            [293, 369, 440], // D minor
            [349, 440, 523], // F major
            [392, 493, 587], // G major
        ];

        const startTime = this.context.currentTime;
        const noteDuration = 0.4;
        const chordDuration = noteDuration * 3;
        const loopDuration = chordDuration * chords.length;

        chords.forEach((chord, chordIndex) => {
            chord.forEach((freq, noteIndex) => {
                const osc = this.context.createOscillator();
                const gain = this.context.createGain();
                const filter = this.context.createBiquadFilter();

                osc.type = 'sine';
                osc.frequency.value = freq;

                filter.type = 'lowpass';
                filter.frequency.value = 800;

                const noteStart = startTime + chordIndex * chordDuration + noteIndex * noteDuration;

                gain.gain.setValueAtTime(0, noteStart);
                gain.gain.linearRampToValueAtTime(0.08, noteStart + 0.05);
                gain.gain.setValueAtTime(0.08, noteStart + noteDuration - 0.1);
                gain.gain.exponentialRampToValueAtTime(0.001, noteStart + noteDuration);

                osc.connect(filter);
                filter.connect(gain);
                gain.connect(this.musicGain);

                osc.start(noteStart);
                osc.stop(noteStart + noteDuration + 0.1);

                this.musicOscillators.push(osc);
            });
        });

        // Schedule next loop
        setTimeout(() => {
            if (this.musicPlaying) {
                this.playMusicLoop();
            }
        }, loopDuration * 1000 - 100);
    }

    stopMusic() {
        this.musicPlaying = false;
        this.musicOscillators.forEach(osc => {
            try {
                osc.stop();
            } catch (e) {}
        });
        this.musicOscillators = [];
    }

    toggleMute() {
        this.isMuted = !this.isMuted;

        if (this.masterGain) {
            this.masterGain.gain.value = this.isMuted ? 0 : 0.5;
        }

        if (this.isMuted) {
            this.stopMusic();
        }

        return this.isMuted;
    }

    setMuted(muted) {
        this.isMuted = muted;

        if (this.masterGain) {
            this.masterGain.gain.value = this.isMuted ? 0 : 0.5;
        }

        if (this.isMuted) {
            this.stopMusic();
        }
    }
}
