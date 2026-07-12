SELECT COUNT(*)
FROM vehicles
WHERE status_id = (
    SELECT status_id
    FROM vehicle_statuses
    WHERE status_name='Available'
);

SELECT COUNT(*)
FROM vehicles
WHERE status_id = (
    SELECT status_id
    FROM vehicle_statuses
    WHERE status_name='On Trip'
);

SELECT COUNT(*)
FROM vehicles
WHERE status_id = (
    SELECT status_id
    FROM vehicle_statuses
    WHERE status_name='In Shop'
);

SELECT COUNT(*)
FROM drivers
WHERE status_id = (
    SELECT status_id
    FROM driver_statuses
    WHERE status_name='On Trip'
);

SELECT COUNT(*)
FROM trips
WHERE status_id = (
    SELECT status_id
    FROM trip_statuses
    WHERE status_name='Draft'
);