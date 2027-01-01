## Major Incident: Redis Database Connectivity Failure

**Severity:** High  
**Affected Component:** User API, Redis and Automated Testing

### Incident Description

During final application testing, the automated test suite experienced a major failure. Out of 26 tests, only 8 passed while 18 failed.

The primary error was:

```text
Error: connect ECONNREFUSED 127.0.0.1:6379
```

### Root Cause

The Redis database container was not running. Further investigation revealed that Docker Desktop was also stopped, making the Docker Engine unavailable.

### Troubleshooting Process

1. Investigated the Redis connection failure.
2. Identified that Docker Desktop was not running.
3. Started Docker Desktop and waited for the Docker Engine.
4. Restarted the Redis container.
5. Verified Redis connectivity.
6. Executed the complete automated test suite again.

### Resolution

After restoring the Redis service, all application tests executed successfully.

**Final test results:**

```text
26 passing (107ms)
0 failing
```

### Lessons Learned

- Database availability is critical for application testing.
- Docker services must be running before dependent tests.
- Infrastructure failures can cause multiple application tests to fail.
- Proper root-cause analysis helps distinguish environment problems from application defects.