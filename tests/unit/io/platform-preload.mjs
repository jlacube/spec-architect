// Preload of C018-TC-048 and C018-TC-049 (tests/unit/io/agent-folder.test.ts): sets `process.platform` to the value of
// SDD_TEST_PLATFORM (win32, linux or darwin) before any module of the process is loaded, so that the comparison of names
// of src/io/agent-folder.ts is shown to give the same result whatever platform the process reports.
const platform = process.env.SDD_TEST_PLATFORM;
if (platform) Object.defineProperty(process, "platform", { value: platform, configurable: true });
