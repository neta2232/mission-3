import { Database as DB } from "better-sqlite3";
import { openDb, runQuery } from "./dal";
// import { openDb, runQuery } from "./dal";


function initDbSchema(db: DB): void {

    const ddl = `
CREATE TABLE IF NOT EXISTS development_teams (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    team_name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS meetings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    team_id INTEGER NOT NULL,
    start_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    end_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    description TEXT NOT NULL,
    meeting_room TEXT NOT NULL,
    
    FOREIGN KEY (team_id) REFERENCES development_teams(id)
);
  `;

    db.exec("BEGIN");
    try {
        db.exec(ddl);
        db.exec("COMMIT");
    } catch (e) {
        db.exec("ROLLBACK");
        throw e;
    }
}

async function generateSampleData() {

     //dev teams
    runQuery(`
INSERT INTO development_teams (team_name) VALUES
    ('Backend Team'),
    ('Frontend Team'),
    ('DevOps Team'),
    ('QA Team'),
    ('Data Engineering Team');
`)
     // meetings 
   runQuery(`
INSERT INTO meetings (team_id, start_date, end_date, description, meeting_room) 
VALUES
    (1, '2025-11-03 08:30:00', '2025-11-03 09:30:00', 'Sprint planning for backend features', 'Orion Room'),
    (1, '2025-11-03 10:00:00', '2025-11-03 11:00:00', 'Code review session', 'Nebula Room'),
    (2, '2025-11-03 09:15:00', '2025-11-03 10:00:00', 'UI/UX design discussion', 'Pixel Room'),
    (2, '2025-11-03 10:15:00', '2025-11-03 11:00:00', 'Mobile responsiveness testing', 'Sketch Room'),
    (3, '2025-11-03 09:25:00', '2025-11-03 10:25:00', 'Infrastructure deployment planning', 'Terraform Room'),
    (3, '2025-11-03 10:30:00', '2025-11-03 11:30:00', 'Monitoring tools setup', 'Prometheus Room'),
    (4, '2025-11-03 09:35:00', '2025-11-03 10:15:00', 'Bug triage and prioritization', 'Selenium Room'),
    (4, '2025-11-03 10:45:00', '2025-11-03 11:30:00', 'Regression testing review', 'Jira Room'),
    (5, '2025-11-03 09:45:00', '2025-11-03 10:45:00', 'Data pipeline optimization', 'Kafka Room'),
    (5, '2025-11-03 11:00:00', '2025-11-03 12:00:00', 'ETL strategy meeting', 'Snowflake Room');
`)

}

console.log("Starting init DB");

openDb().then(async (db) => {
    initDbSchema(db);
    await generateSampleData();
    console.log("Done init DB");
});
