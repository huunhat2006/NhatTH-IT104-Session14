import React, { Component } from "react";
import ModalDelete from "./ModalDelete";
import ModalUpdate from "./ModalUpdate";
import "./modal.css"; // Import CSS modal
import "./Bai9bai10.css"; // Import CSS chính

// Kiểu công việc
type Job = {
  name: string;
  completed: boolean;
};

type JobState = {
  nameJob: string;
  isEmty: boolean;
  jobs: Job[];
  isUpdateModalOpen: boolean;
  isDeleteModalOpen: boolean;
  selectedJobIndex: number | null;
  updateValue: string;
};

export default class Bai9bai10 extends Component<object, JobState> {
  constructor(props: object) {
    super(props);
    this.state = {
      nameJob: "",
      isEmty: false,
      jobs: [],
      isUpdateModalOpen: false,
      isDeleteModalOpen: false,
      selectedJobIndex: null,
      updateValue: "",
    };
  }

  // Xử lý thay đổi input
  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ nameJob: e.target.value, isEmty: false });
  };

  // Thêm công việc mới
  handleClick = () => {
    const newJob = this.state.nameJob.trim();
    if (newJob.length === 0) {
      this.setState({ isEmty: true });
    } else {
      this.setState((prevState) => ({
        jobs: [...prevState.jobs, { name: newJob, completed: false }],
        nameJob: "",
        isEmty: false,
      }));
    }
  };

  // Toggle trạng thái hoàn thành
  toggleComplete = (index: number) => {
    const updatedJobs = [...this.state.jobs];
    updatedJobs[index].completed = !updatedJobs[index].completed;
    this.setState({ jobs: updatedJobs });
  };

  // Nhấn nút sửa
  handleEditClick = (index: number) => {
    this.setState({
      isUpdateModalOpen: true,
      selectedJobIndex: index,
      updateValue: this.state.jobs[index].name,
    });
  };

  // Cập nhật input trong modal sửa
  handleUpdateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ updateValue: e.target.value });
  };

  // Xác nhận sửa
  confirmUpdate = () => {
    const { selectedJobIndex, updateValue, jobs } = this.state;
    if (selectedJobIndex !== null && updateValue.trim() !== "") {
      const updatedJobs = [...jobs];
      updatedJobs[selectedJobIndex] = {
        ...updatedJobs[selectedJobIndex],
        name: updateValue.trim()
      };
      this.setState({
        jobs: updatedJobs,
        isUpdateModalOpen: false,
        selectedJobIndex: null,
        updateValue: "",
      });
    }
  };

  // Nhấn nút xoá
  handleDeleteClick = (index: number) => {
    this.setState({
      isDeleteModalOpen: true,
      selectedJobIndex: index,
    });
  };

  // Xác nhận xoá
  confirmDelete = () => {
    const { selectedJobIndex, jobs } = this.state;
    if (selectedJobIndex !== null) {
      const updatedJobs = [...jobs];
      updatedJobs.splice(selectedJobIndex, 1);
      this.setState({
        jobs: updatedJobs,
        isDeleteModalOpen: false,
        selectedJobIndex: null,
      });
    }
  };

  // Đóng các modal
  cancelModals = () => {
    this.setState({
      isUpdateModalOpen: false,
      isDeleteModalOpen: false,
      selectedJobIndex: null,
      updateValue: "",
    });
  };

  render() {
    return (
      <div className="bai9bai10">
        <h2>Danh sách công việc</h2>

        <div className="inputandadd">
          <input
            type="text"
            placeholder="Nhập tên công việc"
            value={this.state.nameJob}
            onChange={this.handleChange}
          />
          <button onClick={this.handleClick}>Thêm</button>
        </div>

        {this.state.isEmty && (
          <p className="warn">Tên công việc không được để trống</p>
        )}

        <div className="listjobs">
          {this.state.jobs.map((job, index) => (
            <div className="job" key={index}>
              <label className="input">
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={job.completed}
                  onChange={() => this.toggleComplete(index)}
                />
                <p style={{ textDecoration: job.completed ? "line-through" : "none" }}>
                  {job.name}
                </p>
              </label>
              <div className="classbutton">
                <button className="fix" onClick={() => this.handleEditClick(index)}>✏️</button>
                <button className="del" onClick={() => this.handleDeleteClick(index)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>

        <div className="jobfinish">
          <p>
            Công việc đã hoàn thành: <b>
              {this.state.jobs.filter(job => job.completed).length} / {this.state.jobs.length}
            </b></p>
        </div>

        {this.state.isUpdateModalOpen && this.state.selectedJobIndex !== null && (
          <ModalUpdate
            jobName={this.state.updateValue}
            onChange={this.handleUpdateChange}
            onCancel={this.cancelModals}
            onConfirm={this.confirmUpdate}
          />
        )}

        {this.state.isDeleteModalOpen && this.state.selectedJobIndex !== null && (
          <ModalDelete
            jobName={this.state.jobs[this.state.selectedJobIndex].name}
            onCancel={this.cancelModals}
            onConfirm={this.confirmDelete}
          />
        )}
      </div>
    );
  }
}
