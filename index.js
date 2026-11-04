'use strict';

var gitSpawnedStream = require('git-spawned-stream');
var parseStream = require('./lib/parseStream');

function revision(value, name) {
  if (typeof value !== 'string' || !value || value[0] === '-' || value.indexOf('\0') !== -1) {
    throw new TypeError(name + ' must be a non-empty Git revision, not a command option');
  }
  return value;
}

function diffTree(repoPath, ops) {
  var opts = ops || {};
  var rev = revision(opts.rev === undefined ? 'HEAD' : opts.rev, 'rev');
  // Preserve the documented root sentinel as a controlled option only.
  var root = opts.originalRev === undefined || opts.originalRev === '--root';
  var revParent = root ? undefined : revision(opts.originalRev, 'originalRev');

  var args = [];
  args.push('diff-tree', '--patch-with-raw', '--numstat');
  args.push('--full-index', '--no-commit-id', '--no-ext-diff', '--no-textconv', '-M');
  if (root) args.push('--root');
  if (!root) args.push(revParent);
  args.push(rev, '--');

  // when the diff output is bigger than the limit destroy the stream
  var MAX_DIFF_SIZE = opts.MAX_DIFF_SIZE || (3 * 1024 * 1024); // 3 Mb

  return parseStream(gitSpawnedStream(repoPath, args, MAX_DIFF_SIZE), opts);
}

module.exports = diffTree;
