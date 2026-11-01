import { createEnumObject, type EnumObjectMember } from '../enum/enum-object/enum-object';
import { createPod as c, Pod } from '../pod/pod';

// Transactional state
const transactionStatus = createEnumObject(['closed', 'open']);
type TransactionStatus = EnumObjectMember<typeof transactionStatus>;

function updateTransactionState(
  transactionStatusPod: Pod<TransactionStatus>,
  state: TransactionStatus,
  callback: () => void
) {
  callback();
  transactionStatusPod.set(state);
}

function defineTransactionManager(
  onOpen: () => void,
  onCommit: () => void,
  onReject: () => void
) {
  const transactionStatusPod = c<TransactionStatus>(transactionStatus.closed);
  return {
    transactionStatusPod,
    open: () => updateTransactionState(transactionStatusPod, transactionStatus.open, onOpen),
    commit: () => updateTransactionState(transactionStatusPod, transactionStatus.closed, onCommit),
    reject: () => updateTransactionState(transactionStatusPod, transactionStatus.closed, onReject)
  };
}

// Testing
// const $store = {
//   state: null as number | null,
//   buffer: c<number | null>(null)
// };

// const transactionManager = defineTransactionManager(
//   () => ($store.buffer.value = $store.state)
// );