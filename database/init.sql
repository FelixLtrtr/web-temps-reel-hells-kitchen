CREATE TABLE commands (
                         id_command      SERIAL PRIMARY KEY,
                         num_table       INTEGER  NOT NULL,
                         comment         VARCHAR(30),
                         ordered_at      TIME NOT NULL,
                         status          VARCHAR(20) NOT NULL
);

CREATE TABLE items_ordered (
                              id_item     SERIAL PRIMARY KEY,
                              id_command  INT NOT NULL REFERENCES commands(id_command) ON DELETE CASCADE,
                              item        VARCHAR(50) NOT NULL
);

CREATE TABLE users (
                        id                    SERIAL PRIMARY KEY,
                        pseudo                VARCHAR(20) NOT NULL,
                        password              VARCHAR NOT NULL,
                        role                  VARCHAR(20) NOT NULL
);

CREATE TABLE messages (
                          id_message             SERIAL PRIMARY KEY,
                          id_user                INTEGER NOT NULL,
                          user_pseudo            VARCHAR(20) NOT NULL,
                          send_at                TIME NOT NULL,
                          body                   VARCHAR NOT NULL
);