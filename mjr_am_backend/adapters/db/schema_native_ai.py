"""Separate vector spaces. The historical table remains writable by the legacy engine."""

NATIVE_SCHEMA = """
CREATE TABLE IF NOT EXISTS vec.ai_config (
    id INTEGER PRIMARY KEY CHECK(id=1), prefs TEXT NOT NULL,
    engine TEXT NOT NULL, visual TEXT NOT NULL, linguistic TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS vec.ai_vectors (
    asset_id INTEGER NOT NULL, space TEXT NOT NULL, vector BLOB NOT NULL,
    PRIMARY KEY(space, asset_id)
);
CREATE TABLE IF NOT EXISTS vec.ai_labels (
    id INTEGER PRIMARY KEY, asset_id INTEGER NOT NULL, space TEXT NOT NULL,
    caption TEXT NOT NULL, auto_tags TEXT NOT NULL,
    UNIQUE(space, asset_id)
);
CREATE INDEX IF NOT EXISTS vec.ai_vectors_asset ON ai_vectors(asset_id);
CREATE INDEX IF NOT EXISTS vec.ai_labels_asset ON ai_labels(asset_id);
CREATE VIRTUAL TABLE IF NOT EXISTS vec.ai_fts USING fts5(caption, tags, tokenize='unicode61 remove_diacritics 2');
CREATE TRIGGER IF NOT EXISTS vec.ai_labels_insert AFTER INSERT ON ai_labels BEGIN
    INSERT INTO ai_fts(rowid,caption,tags) VALUES(new.id,new.caption,new.auto_tags);
END;
CREATE TRIGGER IF NOT EXISTS vec.ai_labels_update AFTER UPDATE ON ai_labels BEGIN
    UPDATE ai_fts SET caption=new.caption,tags=new.auto_tags WHERE rowid=new.id;
END;
CREATE TRIGGER IF NOT EXISTS vec.ai_labels_delete AFTER DELETE ON ai_labels BEGIN
    DELETE FROM ai_fts WHERE rowid=old.id;
END;

-- A thin list of IDs allows indexed joins without materialising all vector BLOBs.
CREATE TABLE IF NOT EXISTS vec.ai_ids (asset_id INTEGER PRIMARY KEY);
INSERT OR IGNORE INTO vec.ai_ids SELECT asset_id FROM vec.asset_embeddings;
CREATE TRIGGER IF NOT EXISTS vec.ai_legacy_id AFTER INSERT ON asset_embeddings BEGIN
    INSERT OR IGNORE INTO ai_ids VALUES(new.asset_id);
END;
CREATE TRIGGER IF NOT EXISTS vec.ai_vector_id AFTER INSERT ON ai_vectors BEGIN
    INSERT OR IGNORE INTO ai_ids VALUES(new.asset_id);
END;
CREATE TRIGGER IF NOT EXISTS vec.ai_label_id AFTER INSERT ON ai_labels BEGIN
    INSERT OR IGNORE INTO ai_ids VALUES(new.asset_id);
END;
-- SQLite materializes a joined view on the right of a LEFT JOIN. Scalar lookups
-- keep paginated gallery reads proportional to the requested assets.
CREATE VIEW IF NOT EXISTS vec.active_embeddings AS
SELECT i.asset_id, i.asset_id AS id,
    CASE WHEN (SELECT engine FROM ai_config WHERE id=1)='native'
        THEN (SELECT vector FROM ai_vectors WHERE asset_id=i.asset_id AND space=(SELECT visual FROM ai_config WHERE id=1))
        ELSE (SELECT vector FROM asset_embeddings WHERE asset_id=i.asset_id) END AS vector,
    CASE WHEN (SELECT engine FROM ai_config WHERE id=1)='native'
        THEN (SELECT auto_tags FROM ai_labels WHERE asset_id=i.asset_id AND space=(SELECT linguistic FROM ai_config WHERE id=1))
        ELSE (SELECT auto_tags FROM asset_embeddings WHERE asset_id=i.asset_id) END AS auto_tags,
    CASE WHEN (SELECT engine FROM ai_config WHERE id=1)='native'
        THEN (SELECT caption FROM ai_labels WHERE asset_id=i.asset_id AND space=(SELECT linguistic FROM ai_config WHERE id=1))
        END AS native_caption,
    CASE WHEN (SELECT engine FROM ai_config WHERE id=1)='native' THEN NULL
        ELSE (SELECT aesthetic_score FROM asset_embeddings WHERE asset_id=i.asset_id) END AS aesthetic_score
FROM ai_ids i;
"""
