<?php

namespace Database\Seeders;

use App\Models\Exercise;
use Illuminate\Database\Seeder;

class ExerciseSeeder extends Seeder
{
    public function run(): void
    {
        $exercises = [
            // PETTORALI
            ['name' => 'Panca Piana con Bilanciere', 'muscle_group' => 'Pettorali', 'description' => 'Esercizio base per petto, eseguito su panca piana con bilanciere.', 'image' => 'https://placehold.co/400x300/1e3a5f/white?text=Panca+Piana'],
            ['name' => 'Panca Piana con Manubri', 'muscle_group' => 'Pettorali', 'description' => 'Variante con manubri per maggiore range di movimento.', 'image' => 'https://placehold.co/400x300/1e3a5f/white?text=Panca+Manubri'],
            ['name' => 'Panca Inclinata con Bilanciere', 'muscle_group' => 'Pettorali', 'description' => 'Esercizio per la parte superiore del petto.', 'image' => 'https://placehold.co/400x300/1e3a5f/white?text=Panca+Inclinata'],
            ['name' => 'Panca Inclinata con Manubri', 'muscle_group' => 'Pettorali', 'description' => 'Variante inclinata con manubri.', 'image' => 'https://placehold.co/400x300/1e3a5f/white?text=Panca+Inclinata+Manubri'],
            ['name' => 'Panca Declinata', 'muscle_group' => 'Pettorali', 'description' => 'Esercizio per la parte inferiore del petto.', 'image' => 'https://placehold.co/400x300/1e3a5f/white?text=Panca+Declinata'],
            ['name' => 'Cavi Crociati', 'muscle_group' => 'Pettorali', 'description' => 'Esercizio di isolamento per petto ai cavi.', 'image' => 'https://placehold.co/400x300/1e3a5f/white?text=Cavi+Crociati'],
            ['name' => 'Push-Up', 'muscle_group' => 'Pettorali', 'description' => 'Esercizio a corpo libero per petto e tricipiti.', 'image' => 'https://placehold.co/400x300/1e3a5f/white?text=Push-Up'],
            ['name' => 'Dips per Petto', 'muscle_group' => 'Pettorali', 'description' => 'Esercizio composto per petto e tricipiti.', 'image' => 'https://placehold.co/400x300/1e3a5f/white?text=Dips'],
            ['name' => 'Chest Press Machine', 'muscle_group' => 'Pettorali', 'description' => 'Esercizio su macchina per petto.', 'image' => 'https://placehold.co/400x300/1e3a5f/white?text=Chest+Press'],
            ['name' => 'Pec Deck', 'muscle_group' => 'Pettorali', 'description' => 'Macchina per isolamento del petto.', 'image' => 'https://placehold.co/400x300/1e3a5f/white?text=Pec+Deck'],

            // DORSALI
            ['name' => 'Stacco da Terra', 'muscle_group' => 'Dorsali', 'description' => 'Esercizio compound per schiena, glutei e gambe.', 'image' => 'https://placehold.co/400x300/2d5016/white?text=Stacco+Terra'],
            ['name' => 'Rematore con Bilanciere', 'muscle_group' => 'Dorsali', 'description' => 'Esercizio per dorsali e romboidi.', 'image' => 'https://placehold.co/400x300/2d5016/white?text=Rematore+Bilanciere'],
            ['name' => 'Rematore con Manubrio', 'muscle_group' => 'Dorsali', 'description' => 'Variante con manubrio per maggiore controllo.', 'image' => 'https://placehold.co/400x300/2d5016/white?text=Rematore+Manubrio'],
            ['name' => 'Rematore T-Bar', 'muscle_group' => 'Dorsali', 'description' => 'Esercizio per dorsali con T-Bar.', 'image' => 'https://placehold.co/400x300/2d5016/white?text=Rematore+T-Bar'],
            ['name' => 'Lat Machine', 'muscle_group' => 'Dorsali', 'description' => 'Esercizio per latissimus dorsi.', 'image' => 'https://placehold.co/400x300/2d5016/white?text=Lat+Machine'],
            ['name' => 'Lat Machine dietro la testa', 'muscle_group' => 'Dorsali', 'description' => 'Variante del lat machine.', 'image' => 'https://placehold.co/400x300/2d5016/white?text=Lat+Behind+Neck'],
            ['name' => 'Pulley Basso', 'muscle_group' => 'Dorsali', 'description' => 'Esercizio per dorsali al pulley basso.', 'image' => 'https://placehold.co/400x300/2d5016/white?text=Pulley+Basso'],
            ['name' => 'Cavo Unilaterale', 'muscle_group' => 'Dorsali', 'description' => 'Rematore al cavo unilaterale.', 'image' => 'https://placehold.co/400x300/2d5016/white?text=Cavo+Unilaterale'],
            ['name' => 'Pull-Up', 'muscle_group' => 'Dorsali', 'description' => 'Esercizio a corpo libero per dorsali.', 'image' => 'https://placehold.co/400x300/2d5016/white?text=Pull-Up'],
            ['name' => 'Chin-Up', 'muscle_group' => 'Dorsali', 'description' => 'Pull-up con presa supina.', 'image' => 'https://placehold.co/400x300/2d5016/white?text=Chin-Up'],
            ['name' => 'T-Bar Row', 'muscle_group' => 'Dorsali', 'description' => 'Esercizio composto per dorsali.', 'image' => 'https://placehold.co/400x300/2d5016/white?text=T-Bar+Row'],
            ['name' => 'Seated Cable Row', 'muscle_group' => 'Dorsali', 'description' => 'Rematore seduto al cavo.', 'image' => 'https://placehold.co/400x300/2d5016/white?text=Seated+Cable+Row'],

            // SPALLE
            ['name' => 'Military Press', 'muscle_group' => 'Spalle', 'description' => 'Esercizio base per deltoidi con bilanciere.', 'image' => 'https://placehold.co/400x300/6b2d5c/white?text=Military+Press'],
            ['name' => 'Overhead Press con Manubri', 'muscle_group' => 'Spalle', 'description' => 'Press sopra testa con manubri.', 'image' => 'https://placehold.co/400x300/6b2d5c/white?text=OHP+Manubri'],
            ['name' => 'Arnold Press', 'muscle_group' => 'Spalle', 'description' => 'Press con rotazione per spalle.', 'image' => 'https://placehold.co/400x300/6b2d5c/white?text=Arnold+Press'],
            ['name' => 'Lateral Raise', 'muscle_group' => 'Spalle', 'description' => 'Alzate laterali per deltoidi laterali.', 'image' => 'https://placehold.co/400x300/6b2d5c/white?text=Lateral+Raise'],
            ['name' => 'Front Raise', 'muscle_group' => 'Spalle', 'description' => 'Alzate frontali per deltoidi anteriori.', 'image' => 'https://placehold.co/400x300/6b2d5c/white?text=Front+Raise'],
            ['name' => 'Rear Delt Fly', 'muscle_group' => 'Spalle', 'description' => 'Alzate posteriori per deltoidi posteriori.', 'image' => 'https://placehold.co/400x300/6b2d5c/white?text=Rear+Delt+Fly'],
            ['name' => 'Upright Row', 'muscle_group' => 'Spalle', 'description' => 'Esercizio per deltoidi e trapezio.', 'image' => 'https://placehold.co/400x300/6b2d5c/white?text=Upright+Row'],
            ['name' => 'Face Pull', 'muscle_group' => 'Spalle', 'description' => 'Esercizio per rotatori e posteriori.', 'image' => 'https://placehold.co/400x300/6b2d5c/white?text=Face+Pull'],
            ['name' => 'Shoulder Press Machine', 'muscle_group' => 'Spalle', 'description' => 'Press spalle su macchina.', 'image' => 'https://placehold.co/400x300/6b2d5c/white?text=Shoulder+Press+Machine'],
            ['name' => 'Shrugs con Bilanciere', 'muscle_group' => 'Spalle', 'description' => 'Shrugs per trapezio.', 'image' => 'https://placehold.co/400x300/6b2d5c/white?text=Shrugs+Bilanciere'],
            ['name' => 'Shrugs con Manubri', 'muscle_group' => 'Spalle', 'description' => 'Shrugs con manubri.', 'image' => 'https://placehold.co/400x300/6b2d5c/white?text=Shrugs+Manubri'],

            // BRACCIA - BICIPITI
            ['name' => 'Curl con Bilanciere', 'muscle_group' => 'Bicipiti', 'description' => 'Curl classico con bilanciere.', 'image' => 'https://placehold.co/400x300/8b4513/white?text=Curl+Bilanciere'],
            ['name' => 'Curl con Manubri', 'muscle_group' => 'Bicipiti', 'description' => 'Curl con manubri.', 'image' => 'https://placehold.co/400x300/8b4513/white?text=Curl+Manubri'],
            ['name' => 'Curl Martello', 'muscle_group' => 'Bicipiti', 'description' => 'Curl con presa neutra.', 'image' => 'https://placehold.co/400x300/8b4513/white?text=Curl+Martello'],
            ['name' => 'Curl al Cavo', 'muscle_group' => 'Bicipiti', 'description' => 'Curl al cavo alto.', 'image' => 'https://placehold.co/400x300/8b4513/white?text=Curl+Cavo'],
            ['name' => 'Curl Preacher', 'muscle_group' => 'Bicipiti', 'description' => 'Curl su panca preacher.', 'image' => 'https://placehold.co/400x300/8b4513/white?text=Curl+Preacher'],
            ['name' => 'Curl Incline', 'muscle_group' => 'Bicipiti', 'description' => 'Curl su panca inclinata.', 'image' => 'https://placehold.co/400x300/8b4513/white?text=Curl+Incline'],
            ['name' => 'Concentrated Curl', 'muscle_group' => 'Bicipiti', 'description' => 'Curl concentrato unilaterale.', 'image' => 'https://placehold.co/400x300/8b4513/white?text=Concentrated+Curl'],
            ['name' => 'Curl 21', 'muscle_group' => 'Bicipiti', 'description' => 'Curl a 21 rep.', 'image' => 'https://placehold.co/400x300/8b4513/white?text=Curl+21'],

            // BRACCIA - TRICIPITI
            ['name' => 'French Press', 'muscle_group' => 'Tricipiti', 'description' => 'Esercizio per tricipiti con bilanciere.', 'image' => 'https://placehold.co/400x300/4a4a4a/white?text=French+Press'],
            ['name' => 'French Press con Manubri', 'muscle_group' => 'Tricipiti', 'description' => 'Variante con manubrio.', 'image' => 'https://placehold.co/400x300/4a4a4a/white?text=French+Press+Manubri'],
            ['name' => 'Tricep Pushdown', 'muscle_group' => 'Tricipiti', 'description' => 'Pushdown al cavo basso.', 'image' => 'https://placehold.co/400x300/4a4a4a/white?text=Tricep+Pushdown'],
            ['name' => 'Tricep Pushdown con Corda', 'muscle_group' => 'Tricipiti', 'description' => 'Pushdown con corda.', 'image' => 'https://placehold.co/400x300/4a4a4a/white?text=Pushdown+Corda'],
            ['name' => 'Overhead Tricep Extension', 'muscle_group' => 'Tricipiti', 'description' => 'Estensione sopra testa.', 'image' => 'https://placehold.co/400x300/4a4a4a/white?text=Overhead+Extension'],
            ['name' => 'Skull Crusher', 'muscle_group' => 'Tricipiti', 'description' => 'Esercizio per tricipiti a terra.', 'image' => 'https://placehold.co/400x300/4a4a4a/white?text=Skull+Crusher'],
            ['name' => 'Dips per Tricipiti', 'muscle_group' => 'Tricipiti', 'description' => 'Dips su panca.', 'image' => 'https://placehold.co/400x300/4a4a4a/white?text=Dips+Tricipiti'],
            ['name' => 'Close Grip Bench Press', 'muscle_group' => 'Tricipiti', 'description' => 'Panca piana presa stretta.', 'image' => 'https://placehold.co/400x300/4a4a4a/white?text=Close+Grip+Bench'],
            ['name' => 'Tricep Machine', 'muscle_group' => 'Tricipiti', 'description' => 'Macchina per tricipiti.', 'image' => 'https://placehold.co/400x300/4a4a4a/white?text=Tricep+Machine'],

            // GAMBE - QUADRICEPI
            ['name' => 'Squat', 'muscle_group' => 'Quadricipiti', 'description' => 'Esercizio base per gambe con bilanciere.', 'image' => 'https://placehold.co/400x300/1e40af/white?text=Squat'],
            ['name' => 'Front Squat', 'muscle_group' => 'Quadricipiti', 'description' => 'Squat con bilanciere anteriore.', 'image' => 'https://placehold.co/400x300/1e40af/white?text=Front+Squat'],
            ['name' => 'Leg Press', 'muscle_group' => 'Quadricipiti', 'description' => 'Esercizio su leg press.', 'image' => 'https://placehold.co/400x300/1e40af/white?text=Leg+Press'],
            ['name' => 'Hack Squat', 'muscle_group' => 'Quadricipiti', 'description' => 'Squat alla hack.', 'image' => 'https://placehold.co/400x300/1e40af/white?text=Hack+Squat'],
            ['name' => 'Leg Extension', 'muscle_group' => 'Quadricipiti', 'description' => 'Estensione gambe su macchina.', 'image' => 'https://placehold.co/400x300/1e40af/white?text=Leg+Extension'],
            ['name' => 'Lunge', 'muscle_group' => 'Quadricipiti', 'description' => 'Affondi in avanti.', 'image' => 'https://placehold.co/400x300/1e40af/white?text=Lunge'],
            ['name' => 'Walking Lunge', 'muscle_group' => 'Quadricipiti', 'description' => 'Affondi camminati.', 'image' => 'https://placehold.co/400x300/1e40af/white?text=Walking+Lunge'],
            ['name' => 'Bulgarian Split Squat', 'muscle_group' => 'Quadricipiti', 'description' => 'Squat bulgaro su panca.', 'image' => 'https://placehold.co/400x300/1e40af/white?text=Bulgarian+Split'],
            ['name' => 'Goblet Squat', 'muscle_group' => 'Quadricipiti', 'description' => 'Squat con manubrio al petto.', 'image' => 'https://placehold.co/400x300/1e40af/white?text=Goblet+Squat'],
            ['name' => 'Step Up', 'muscle_group' => 'Quadricipiti', 'description' => 'Salita su panca.', 'image' => 'https://placehold.co/400x300/1e40af/white?text=Step+Up'],

            // GAMBE - ISCHIOCRURALI
            ['name' => 'Stacco Rumeno', 'muscle_group' => 'Ischiocrurali', 'description' => 'Stacco con gambe semi-stese.', 'image' => 'https://placehold.co/400x300/7c3aed/white?text=Stacco+Rumeno'],
            ['name' => 'Leg Curl', 'muscle_group' => 'Ischiocrurali', 'description' => 'Flessione gambe su macchina.', 'image' => 'https://placehold.co/400x300/7c3aed/white?text=Leg+Curl'],
            ['name' => 'Leg Curl da Seduto', 'muscle_group' => 'Ischiocrurali', 'description' => 'Flessione gambe seduto.', 'image' => 'https://placehold.co/400x300/7c3aed/white?text=Seated+Leg+Curl'],
            ['name' => 'Good Morning', 'muscle_group' => 'Ischiocrurali', 'description' => 'Esercizio per posterior.', 'image' => 'https://placehold.co/400x300/7c3aed/white?text=Good+Morning'],
            ['name' => 'Nordic Curl', 'muscle_group' => 'Ischiocrurali', 'description' => 'Esercizio avanzato per posterior.', 'image' => 'https://placehold.co/400x300/7c3aed/white?text=Nordic+Curl'],
            ['name' => 'Romanian Deadlift', 'muscle_group' => 'Ischiocrurali', 'description' => 'Variante dello stacco.', 'image' => 'https://placehold.co/400x300/7c3aed/white?text=Romanian+DL'],

            // GAMBE - POLPACCI
            ['name' => 'Calf Raise in Piedi', 'muscle_group' => 'Polpacci', 'description' => 'Alzate polpacci in piedi.', 'image' => 'https://placehold.co/400x300/059669/white?text=Calf+Raise+Standing'],
            ['name' => 'Calf Raise da Seduto', 'muscle_group' => 'Polpacci', 'description' => 'Alzate polpacci seduto.', 'image' => 'https://placehold.co/400x300/059669/white?text=Calf+Raise+Seated'],
            ['name' => 'Calf Press', 'muscle_group' => 'Polpacci', 'description' => 'Press polpacci alla leg press.', 'image' => 'https://placehold.co/400x300/059669/white?text=Calf+Press'],
            ['name' => 'Donkey Calf Raise', 'muscle_group' => 'Polpacci', 'description' => 'Alzate polpacci asino.', 'image' => 'https://placehold.co/400x300/059669/white?text=Donkey+Calf'],

            // GAMBE - GLUTEI
            ['name' => 'Hip Thrust', 'muscle_group' => 'Glutei', 'description' => 'Esercizio per glutei con bilanciere.', 'image' => 'https://placehold.co/400x300/db2777/white?text=Hip+Thrust'],
            ['name' => 'Hip Thrust con Manubri', 'muscle_group' => 'Glutei', 'description' => 'Variante con manubri.', 'image' => 'https://placehold.co/400x300/db2777/white?text=Hip+Thrust+Manubri'],
            ['name' => 'Glute Bridge', 'muscle_group' => 'Glutei', 'description' => 'Ponte per glutei a terra.', 'image' => 'https://placehold.co/400x300/db2777/white?text=Glute+Bridge'],
            ['name' => 'Cable Kickback', 'muscle_group' => 'Glutei', 'description' => 'Kickback al cavo.', 'image' => 'https://placehold.co/400x300/db2777/white?text=Cable+Kickback'],
            ['name' => 'Sumo Deadlift', 'muscle_group' => 'Glutei', 'description' => 'Stacco sumo per glutei.', 'image' => 'https://placehold.co/400x300/db2777/white?text=Sumo+Deadlift'],

            // ADDOMINALI
            ['name' => 'Crunch', 'muscle_group' => 'Addominali', 'description' => 'Esercizio base per addominali.', 'image' => 'https://placehold.co/400x300/ea580c/white?text=Crunch'],
            ['name' => 'Crunch su Panca', 'muscle_group' => 'Addominali', 'description' => 'Crunch su panca inclinata.', 'image' => 'https://placehold.co/400x300/ea580c/white?text=Incline+Crunch'],
            ['name' => 'Leg Raise', 'muscle_group' => 'Addominali', 'description' => 'Sollevamento gambe.', 'image' => 'https://placehold.co/400x300/ea580c/white?text=Leg+Raise'],
            ['name' => 'Hanging Leg Raise', 'muscle_group' => 'Addominali', 'description' => 'Sollevamento gambe alla sbarra.', 'image' => 'https://placehold.co/400x300/ea580c/white?text=Hanging+Leg+Raise'],
            ['name' => 'Plank', 'muscle_group' => 'Addominali', 'description' => 'Ponte frontale.', 'image' => 'https://placehold.co/400x300/ea580c/white?text=Plank'],
            ['name' => 'Side Plank', 'muscle_group' => 'Addominali', 'description' => 'Ponte laterale.', 'image' => 'https://placehold.co/400x300/ea580c/white?text=Side+Plank'],
            ['name' => 'Russian Twist', 'muscle_group' => 'Addominali', 'description' => 'Twist russo.', 'image' => 'https://placehold.co/400x300/ea580c/white?text=Russian+Twist'],
            ['name' => 'Ab Wheel Rollout', 'muscle_group' => 'Addominali', 'description' => 'Rollout con ruota addominale.', 'image' => 'https://placehold.co/400x300/ea580c/white?text=Ab+Wheel'],
            ['name' => 'Cable Crunch', 'muscle_group' => 'Addominali', 'description' => 'Crunch al cavo.', 'image' => 'https://placehold.co/400x300/ea580c/white?text=Cable+Crunch'],
            ['name' => 'Mountain Climber', 'muscle_group' => 'Addominali', 'description' => 'Scalatore.', 'image' => 'https://placehold.co/400x300/ea580c/white?text=Mountain+Climber'],
            ['name' => 'Dead Bug', 'muscle_group' => 'Addominali', 'description' => 'Esercizio per core.', 'image' => 'https://placehold.co/400x300/ea580c/white?text=Dead+Bug'],
            ['name' => 'Bicycle Crunch', 'muscle_group' => 'Addominali', 'description' => 'Crunch bicicletta.', 'image' => 'https://placehold.co/400x300/ea580c/white?text=Bicycle+Crunch'],

            // AVAMBRACCI
            ['name' => 'Wrist Curl', 'muscle_group' => 'Avambracci', 'description' => 'Curl polsi con bilanciere.', 'image' => 'https://placehold.co/400x300/475569/white?text=Wrist+Curl'],
            ['name' => 'Reverse Wrist Curl', 'muscle_group' => 'Avambracci', 'description' => 'Curl polsi inverso.', 'image' => 'https://placehold.co/400x300/475569/white?text=Reverse+Wrist+Curl'],
            ['name' => 'Farmer Walk', 'muscle_group' => 'Avambracci', 'description' => 'Camminata con manubri pesanti.', 'image' => 'https://placehold.co/400x300/475569/white?text=Farmer+Walk'],
        ];

        foreach ($exercises as $exercise) {
            Exercise::create($exercise);
        }
    }
}
