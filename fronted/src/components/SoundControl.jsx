import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const SoundControl = () => {
    const [enabled, setEnabled] = useState(false);
    const [error, setError] = useState("");
    const audioContextRef = useRef(null);

    const toggleSound = async () => {
        if (enabled) {
            setEnabled(false);
            return;
        }

        const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextConstructor) {
            setError("This browser does not support interface sounds.");
            return;
        }

        try {
            const audioContext = audioContextRef.current || new AudioContextConstructor();
            await audioContext.resume();
            audioContextRef.current = audioContext;
            setError("");
            setEnabled(true);
        } catch (audioError) {
            setError(`Interface sounds could not be enabled: ${audioError.message}`);
        }
    };

    useEffect(() => {
        const audioContext = audioContextRef.current;
        if (!audioContext) return undefined;

        const updateAudioState = enabled ? audioContext.resume() : audioContext.suspend();
        updateAudioState.catch((audioError) => {
            setError(`Interface sound state could not be changed: ${audioError.message}`);
        });
        return undefined;
    }, [enabled]);

    useEffect(() => {
        if (!enabled) return undefined;

        const playInteractionTone = (event) => {
            const target = event.target instanceof Element ? event.target.closest("a[href], button") : null;
            const audioContext = audioContextRef.current;
            if (!target || target.closest(".sound-control") || !audioContext || audioContext.state !== "running") return;

            const oscillator = audioContext.createOscillator();
            const volume = audioContext.createGain();
            const now = audioContext.currentTime;
            oscillator.type = "sine";
            oscillator.frequency.setValueAtTime(620, now);
            oscillator.frequency.exponentialRampToValueAtTime(880, now + 0.065);
            volume.gain.setValueAtTime(0.0001, now);
            volume.gain.exponentialRampToValueAtTime(0.018, now + 0.012);
            volume.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
            oscillator.connect(volume);
            volume.connect(audioContext.destination);
            oscillator.start(now);
            oscillator.stop(now + 0.12);
        };

        document.addEventListener("pointerdown", playInteractionTone, true);
        return () => document.removeEventListener("pointerdown", playInteractionTone, true);
    }, [enabled]);

    useEffect(() => () => {
        const audioContext = audioContextRef.current;
        if (audioContext && audioContext.state !== "closed") void audioContext.close();
    }, []);

    return (
        <span className="sound-control">
            <button
                className="icon-button sound-toggle"
                type="button"
                aria-label={enabled ? "Mute interface sounds" : "Enable interface sounds"}
                aria-pressed={enabled}
                aria-describedby={error ? "sound-status" : undefined}
                title={error || (enabled ? "Mute interface sounds" : "Enable interface sounds")}
                onClick={toggleSound}
            >
                {enabled ? <Volume2 size={19} /> : <VolumeX size={19} />}
            </button>
            {error && <span className="sound-status" id="sound-status" role="status">{error}</span>}
        </span>
    );
};

export default SoundControl;
