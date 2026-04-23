import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getWorkouts, getExercises } from './api';
import './Progress.css';

export function Progress() {
    const [chartData, setChartData] = useState([]);
    const [selectedExercise, setSelectedExercise] = useState('');
    const [exercises, setExercises] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadExercises();
    }, []);

    useEffect(() => {
        if (selectedExercise) {
            loadChartData();
        }
    }, [selectedExercise]);

    const loadExercises = async () => {
        try {
            const res = await getExercises();
            setExercises(res.data);
            if (res.data.length > 0) {
                setSelectedExercise(res.data[0].id);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const loadChartData = async () => {
        try {
            const res = await getWorkouts();
            const workouts = res.data.filter(w => w.exercise_id === parseInt(selectedExercise));

            const data = workouts
                .sort((a, b) => new Date(a.performed_at) - new Date(b.performed_at))
                .map(w => ({
                    date: new Date(w.performed_at).toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit' }),
                    weight: w.weight,
                    reps: w.reps,
                    volume: w.weight * w.reps * w.sets
                }));

            setChartData(data);
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div className="loading">Caricamento...</div>;

    const selectedEx = exercises.find(e => e.id === parseInt(selectedExercise));

    return (
        <div className="progress">
            <h1>📈 Progressi</h1>

            <div className="exercise-selector">
                <label>Seleziona esercizio:</label>
                <select
                    value={selectedExercise}
                    onChange={(e) => setSelectedExercise(e.target.value)}
                >
                    {exercises.map(ex => (
                        <option key={ex.id} value={ex.id}>
                            {ex.name}
                        </option>
                    ))}
                </select>
            </div>

            {chartData.length === 0 ? (
                <div className="no-data">
                    <p>Nessun dato disponibile per questo esercizio.</p>
                    <p>Aggiungi alcuni allenamenti per vedere i progressi!</p>
                </div>
            ) : (
                <>
                    <div className="chart-container">
                        <h3>Peso (kg) - {selectedEx?.name}</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="date" />
                                <YAxis />
                                <Tooltip />
                                <Line
                                    type="monotone"
                                    dataKey="weight"
                                    stroke="#4f46e5"
                                    strokeWidth={2}
                                    dot={{ fill: '#4f46e5' }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="chart-container">
                        <h3>Volume totale (kg) - {selectedEx?.name}</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="date" />
                                <YAxis />
                                <Tooltip />
                                <Line
                                    type="monotone"
                                    dataKey="volume"
                                    stroke="#10b981"
                                    strokeWidth={2}
                                    dot={{ fill: '#10b981' }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="stats">
                        <div className="stat-card">
                            <span className="stat-label">Peso max</span>
                            <span className="stat-value">
                                {Math.max(...chartData.map(d => d.weight))} kg
                            </span>
                        </div>
                        <div className="stat-card">
                            <span className="stat-label">Volume totale</span>
                            <span className="stat-value">
                                {chartData.reduce((sum, d) => sum + d.volume, 0).toLocaleString()} kg
                            </span>
                        </div>
                        <div className="stat-card">
                            <span className="stat-label">Allenamenti</span>
                            <span className="stat-value">{chartData.length}</span>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}