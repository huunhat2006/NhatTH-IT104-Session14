import React from 'react';
import './modal.css';

type Props = {
  jobName: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ModalUpdate({ jobName, onChange, onConfirm, onCancel }: Props) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>Cập nhật công việc</h2>
          <span className="close-btn" onClick={onCancel}>&times;</span>
        </div>
        <label htmlFor="updateInput" className='jobName'>Tên công việc</label>
        <input
          id="updateInput"
          type="text"
          value={jobName}
          onChange={onChange}
        />
        <div className="modal-buttons">
          <button className="cancel-btn" onClick={onCancel}>Hủy</button>
          <button className="confirm-btn" onClick={onConfirm}>Đồng ý</button>
        </div>
      </div>
    </div>
  );
}
