<?php
echo password_hash("admin123", PASSWORD_DEFAULT);

INSERT INTO admins (login_id, password)
VALUES ('admin', '↑ここにhash文字列');
