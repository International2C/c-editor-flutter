/// Runs completion bookkeeping natively, including for rejected host futures.
///
/// The interpreted runtime cannot resume an `await` into a catch/finally block
/// after a native future rejects. This helper always invokes [onComplete] once,
/// before its returned future settles. A failed operation keeps its original
/// error and stack unless [suppressErrors] is true. Use suppression only after
/// the completion callback has handled the failure for the user.
Future<void> pluginWhenComplete(
  Future<void> future,
  void Function(bool succeeded) onComplete, [
  bool suppressErrors = false,
]) => future.then<void>(
  (_) => onComplete(true),
  onError: (Object error, StackTrace stack) {
    try {
      onComplete(false);
    } finally {
      if (!suppressErrors) Error.throwWithStackTrace(error, stack);
    }
  },
);
