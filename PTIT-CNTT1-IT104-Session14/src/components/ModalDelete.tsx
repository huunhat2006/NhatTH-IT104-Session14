import React from 'react';
import './modal.css';

type Props = {
  jobName: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ModalDelete({ jobName, onConfirm, onCancel }: Props) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>Xác nhận</h2>
          <span className="close-btn" onClick={onCancel}>&times;</span>
        </div>
        <p className="warning-text">
          ❗Bạn có xác nhận xoá công việc <b>{jobName}</b> không?
        </p>
        <div className="modal-buttons">
          <button className="cancel-btn" onClick={onCancel}>Hủy</button>
          <button className="confirm-btn" onClick={onConfirm}>Đồng ý</button>
        </div>
      </div>
    </div>
  );
}
