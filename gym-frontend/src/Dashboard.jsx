import { useState, useEffect } from 'react';
import {
    getWorkouts,
    deleteWorkout,
    getExercises,
    getMuscleGroups,
    createWorkout,
} from './api';
import './Dashboard.css';

const emptyRow = () => ({
    exercise_id: '',
    weight: '',
    reps: '',
    sets: '',
    tempo: '',
    rest: '',
    performed_at: new Date().toISOString().slice(0, 16),
});

const createSection = (id, type, count) => ({
    id,
    title: type === 'circuit' ? `Circuito ${count}` : `Sezione ${count}`,
    rows: [emptyRow()],
});

export function Dashboard() {
    const [workouts, setWorkouts] = useState([]);
    const [exercises, setExercises] = useState([]);
    const [muscleGroups, setMuscleGroups] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('circuit');
    const [sections, setSections] = useState([createSection('section-1', 'circuit', 1)]);
    const [selectedSectionId, setSelectedSectionId] = useState('section-1');
    const [search, setSearch] = useState('');
    const [selectedMuscleGroup, setSelectedMuscleGroup] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [workoutsRes, exercisesRes, muscleGroupsRes] = await Promise.all([
                getWorkouts(),
                getExercises(),
                getMuscleGroups(),
            ]);
            setWorkouts(workoutsRes.data);
            setExercises(exercisesRes.data);
            setMuscleGroups(muscleGroupsRes.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const selectedSection = sections.find((section) => section.id === selectedSectionId) || sections[0];

    const handleRowChange = (sectionId, index, field, value) => {
        setSections((draft) =>
            draft.map((section) =>
                section.id === sectionId
                    ? {
                          ...section,
                          rows: section.rows.map((row, rowIndex) =>
                              rowIndex === index ? { ...row, [field]: value } : row
                          ),
                      }
                    : section
            )
        );
    };

    const addRow = (sectionId) => {
        setSections((draft) =>
            draft.map((section) =>
                section.id === sectionId
                    ? { ...section, rows: [...section.rows, emptyRow()] }
                    : section
            )
        );
    };

    const removeRow = (sectionId, index) => {
        setSections((draft) =>
            draft.map((section) =>
                section.id === sectionId
                    ? { ...section, rows: section.rows.filter((_, rowIndex) => rowIndex !== index) }
                    : section
            )
        );
    };

    const createNewSection = () => {
        const count = sections.filter((section) => section.title.toLowerCase().includes(activeTab)).length + 1;
        const newSection = createSection(`section-${Date.now()}`, activeTab, count);
        setSections((draft) => [...draft, newSection]);
        setSelectedSectionId(newSection.id);
    };

    const handleAddExercise = (exercise) => {
        if (!selectedSection) return;
        setSections((draft) =>
            draft.map((section) =>
                section.id === selectedSection.id
                    ? {
                          ...section,
                          rows: [
                              ...section.rows,
                              {
                                  ...emptyRow(),
                                  exercise_id: exercise.id,
                              },
                          ],
                      }
                    : section
            )
        );
    };

    const handleSaveSection = async (e) => {
        e.preventDefault();
        const validRows = selectedSection.rows.filter((row) => row.exercise_id && row.sets && row.reps);

        if (validRows.length === 0) {
            alert('Aggiungi almeno una riga valida con esercizio, serie e ripetizioni.');
            return;
        }

        try {
            await Promise.all(
                validRows.map((row) =>
                    createWorkout({
                        exercise_id: row.exercise_id,
                        weight: parseFloat(row.weight) || 0,
                        reps: parseInt(row.reps, 10),
                        sets: parseInt(row.sets, 10),
                        performed_at: row.performed_at,
                    })
                )
            );
            setSections((draft) =>
                draft.map((section) =>
                    section.id === selectedSection.id
                        ? { ...section, rows: [emptyRow()] }
                        : section
                )
            );
            loadData();
            alert('Scheda salvata con successo');
        } catch (err) {
            console.error(err);
            alert('Errore durante il salvataggio della scheda.');
        }
    };

    const handleDelete = async (id) => {
        if (confirm('Sei sicuro di voler eliminare?')) {
            try {
                await deleteWorkout(id);
                loadData();
            } catch (err) {
                alert('Errore nell\'eliminazione');
            }
        }
    };

    if (loading) return <div className="loading">Caricamento...</div>;

    const filteredExercises = exercises.filter((exercise) => {
        const matchesSearch = exercise.name.toLowerCase().includes(search.toLowerCase());
        const matchesGroup = selectedMuscleGroup ? exercise.muscle_group === selectedMuscleGroup : true;
        return matchesSearch && matchesGroup;
    });

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <div>
                    <h1>Dashboard Allenamenti</h1>
                    <p>Costruisci circuiti e sezioni con la tua libreria esercizi, poi salva la scheda in un attimo.</p>
                </div>
                <div className="header-actions">
                    <div className="tab-group">
                        <button
                            type="button"
                            className={`tab ${activeTab === 'circuit' ? 'active' : ''}`}
                            onClick={() => setActiveTab('circuit')}
                        >
                            Circuit
                        </button>
                        <button
                            type="button"
                            className={`tab ${activeTab === 'section' ? 'active' : ''}`}
                            onClick={() => setActiveTab('section')}
                        >
                            Section
                        </button>
                    </div>
                    <button type="button" className="btn-primary" onClick={createNewSection}>
                        + Nuova {activeTab === 'circuit' ? 'sezione' : 'sezione'}
                    </button>
                </div>
            </div>

            <div className="dashboard-grid">
                <section className="session-panel">
                    <div className="panel-header">
                        <div>
                            <h2>{activeTab === 'circuit' ? 'Circuito corrente' : 'Sezione corrente'}</h2>
                            <p>Seleziona una sezione per visualizzare le righe e aggiungere esercizi.</p>
                        </div>
                        <button type="button" className="btn-secondary" onClick={() => addRow(selectedSection.id)}>
                            + Aggiungi riga
                        </button>
                    </div>

                    <div className="section-tabs">
                        {sections.map((section) => (
                            <button
                                key={section.id}
                                type="button"
                                className={`section-pill ${section.id === selectedSection.id ? 'active' : ''}`}
                                onClick={() => setSelectedSectionId(section.id)}
                            >
                                {section.title}
                            </button>
                        ))}
                    </div>

                    <form className="session-form" onSubmit={handleSaveSection}>
                        <div className="session-table">
                            <div className="session-row session-row-head">
                                <span>ESERCIZIO</span>
                                <span>SERIE</span>
                                <span>RIPETIZ.</span>
                                <span>PESO</span>
                                <span>TEMPO</span>
                                <span>REST</span>
                                <span>DATA</span>
                                <span></span>
                            </div>

                            {selectedSection.rows.map((row, index) => (
                                <div key={index} className="session-row">
                                    <select
                                        value={row.exercise_id}
                                        onChange={(e) => handleRowChange(selectedSection.id, index, 'exercise_id', e.target.value)}
                                        required
                                    >
                                        <option value="">Scegli esercizio</option>
                                        {exercises.map((exercise) => (
                                            <option key={exercise.id} value={exercise.id}>
                                                {exercise.name}
                                            </option>
                                        ))}
                                    </select>
                                    <input
                                        type="number"
                                        value={row.sets}
                                        onChange={(e) => handleRowChange(selectedSection.id, index, 'sets', e.target.value)}
                                        placeholder="0"
                                        min="1"
                                        required
                                    />
                                    <input
                                        type="number"
                                        value={row.reps}
                                        onChange={(e) => handleRowChange(selectedSection.id, index, 'reps', e.target.value)}
                                        placeholder="0"
                                        min="1"
                                        required
                                    />
                                    <input
                                        type="number"
                                        value={row.weight}
                                        onChange={(e) => handleRowChange(selectedSection.id, index, 'weight', e.target.value)}
                                        placeholder="kg"
                                        min="0"
                                        step="0.5"
                                    />
                                    <input
                                        type="text"
                                        value={row.tempo}
                                        onChange={(e) => handleRowChange(selectedSection.id, index, 'tempo', e.target.value)}
                                        placeholder="2-1-2"
                                    />
                                    <input
                                        type="text"
                                        value={row.rest}
                                        onChange={(e) => handleRowChange(selectedSection.id, index, 'rest', e.target.value)}
                                        placeholder="90s"
                                    />
                                    <input
                                        type="datetime-local"
                                        value={row.performed_at}
                                        onChange={(e) => handleRowChange(selectedSection.id, index, 'performed_at', e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        className="btn-delete-sm"
                                        onClick={() => removeRow(selectedSection.id, index)}
                                    >
                                        ×
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="session-actions">
                            <button type="submit" className="btn-primary">
                                Salva sezione
                            </button>
                        </div>
                    </form>

                    <div className="history-panel">
                        <h3>Storico allenamenti</h3>
                        {workouts.length === 0 ? (
                            <p className="empty">Nessun allenamento registrato</p>
                        ) : (
                            workouts.map((workout) => (
                                <div key={workout.id} className="history-card">
                                    <div>
                                        <strong>{workout.exercise?.name || 'Esercizio'}</strong>
                                        <span>{workout.exercise?.muscle_group}</span>
                                    </div>
                                    <div className="history-details">
                                        <span>{workout.sets} x {workout.reps}</span>
                                        <span>{workout.weight} kg</span>
                                        <span>{new Date(workout.performed_at).toLocaleDateString('it-IT')}</span>
                                    </div>
                                    <button className="btn-delete-sm" onClick={() => handleDelete(workout.id)}>
                                        ×
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </section>

                <aside className="exercise-panel">
                    <div className="panel-header">
                        <div>
                            <h2>Libreria esercizi</h2>
                            <p>Seleziona un esercizio per aggiungerlo rapidamente alla scheda.</p>
                        </div>
                    </div>

                    <div className="filters">
                        <input
                            type="search"
                            placeholder="Cerca esercizio"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <select
                            value={selectedMuscleGroup}
                            onChange={(e) => setSelectedMuscleGroup(e.target.value)}
                        >
                            <option value="">Tutti i gruppi</option>
                            {muscleGroups.map((group) => (
                                <option key={group} value={group}>
                                    {group}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="exercise-list">
                        {filteredExercises.map((exercise) => (
                            <div key={exercise.id} className="exercise-card">
                                <div>
                                    <h4>{exercise.name}</h4>
                                    <p>{exercise.muscle_group}</p>
                                </div>
                                <div className="exercise-actions">
                                    <button type="button" className="btn-secondary" onClick={() => handleAddExercise(exercise)}>
                                        Aggiungi
                                    </button>
                                    <button type="button" className="btn-tertiary">
                                        Modifica
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </aside>
            </div>
        </div>
    );
}
