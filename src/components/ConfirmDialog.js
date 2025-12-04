import React from "react";
import { FiAlertCircle, FiX } from "react-icons/fi";
import "../styles/ConfirmDialog.css";

const ConfirmDialog = ({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  isDangerous = false,
}) => {
  if (!isOpen) return null;

  return (
    <div className="confirm-overlay" onClick={onCancel}>
      <div className="confirm-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-header">
          <div className="confirm-icon-wrapper">
            <FiAlertCircle
              className={`confirm-icon ${isDangerous ? "danger" : ""}`}
            />
          </div>
          <button className="confirm-close-btn" onClick={onCancel}>
            <FiX />
          </button>
        </div>

        <div className="confirm-content">
          <h3>{title}</h3>
          <p>{message}</p>
        </div>

        <div className="confirm-footer">
          <button className="confirm-btn cancel" onClick={onCancel}>
            Cancel
          </button>
          <button
            className={`confirm-btn ${isDangerous ? "danger" : "primary"}`}
            onClick={onConfirm}
          >
            {isDangerous ? "Delete" : "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
