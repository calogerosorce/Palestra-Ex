import { useState, useEffect } from 'react';
import './Timer.css';

export function Timer() {
    const [seconds, setSeconds] = useState(90);
    const [isRunning, setIsRunning] = useState(false);
    const [initialTime, setInitialTime] = useState(90);

    useEffect(() => {
        let interval = null;
        if (isRunning && seconds > 0) {
            interval = setInterval(() => {
                setSeconds(s => s - 1);
            }, 1000);
        } else if (seconds === 0) {
            setIsRunning(false);
            playAlarm();
        }
        return () => clearInterval(interval);
    }, [isRunning, seconds]);

    const playAlarm = () => {
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2teleScVaq3V2p9wIRlqr9jdo3cxHWax2t2feTMaaLnZ3Z97OB5ouNren3w3HWe42t2ffTkeZrja3Z98OB5luNren3w3HWW32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren3w3HWS32t2ffTceZLfa3Z98OB5kuNren');
    };

    const formatTime = (secs) => {
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const start = () => setIsRunning(true);
    const pause = () => setIsRunning(false);
    const reset = () => {
        setIsRunning(false);
        setSeconds(initialTime);
    };

    const setTime = (time) => {
        setInitialTime(time);
        setSeconds(time);
        setIsRunning(false);
    };

    const presets = [30, 60, 90, 120, 180];

    return (
        <div className="timer">
            <h1>⏱️ Timer Recupero</h1>

            <div className="timer-display">
                <span className={`time ${seconds === 0 ? 'finished' : ''}`}>
                    {formatTime(seconds)}
                </span>
            </div>

            <div className="timer-controls">
                {!isRunning ? (
                    <button className="btn-start" onClick={start}>
                        ▶ Start
                    </button>
                ) : (
                    <button className="btn-pause" onClick={pause}>
                        ⏸ Pausa
                    </button>
                )}
                <button className="btn-reset" onClick={reset}>
                    ↺ Reset
                </button>
            </div>

            <div className="presets">
                <span>Preset:</span>
                {presets.map(p => (
                    <button
                        key={p}
                        className={`preset-btn ${initialTime === p ? 'active' : ''}`}
                        onClick={() => setTime(p)}
                    >
                        {p}s
                    </button>
                ))}
            </div>

            {seconds === 0 && (
                <div className="alarm-message">
                    🎉 Recupero completato!
                </div>
            )}
        </div>
    );
}