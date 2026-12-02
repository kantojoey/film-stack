// Converts anything into a minute-based time (to use for runtime calculations)
function toMinutes(hour, minute) {

    let h = Number(hour);

    return (h || 0 ) * 60 + (Number(minute) || 0);
};

// Variation of above function to be used for showtimes, using the AM/PM period to determine the calculation method
function toShowtimeMinutes(hour, minute, period) {

    let h = Number(hour);

    if (period === "AM" && h === 12) {
        h = 0;
    }
    if (period === "PM" && h !== 12) {
        h += 12;
    }

    return (h || 0 ) * 60 + (Number(minute) || 0);
};

// Takes result from toShowtimeMinutes() and adds trailer allowance to estimate start time with minutes-based method
function estimateStartTime(showtimeMins, trailers) {
    
    return showtimeMins +(Number(trailers) || 0);

};

// Takes converted runtime and adds it to converted, estimated start time
function estimateEndTime(startMins, runtimeMins) {
    return startMins + runtimeMins;
}

export { toMinutes, toShowtimeMinutes, estimateStartTime, estimateEndTime};
