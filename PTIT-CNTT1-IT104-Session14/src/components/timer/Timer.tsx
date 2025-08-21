import React, { Component } from 'react';
import './timer.css';

type StateType = {
    time: number;
    isRunning: boolean;
};

export default class Timer extends Component<object, StateType> {
    timeId: ReturnType<typeof setInterval> | null = null;

    constructor(props: object) {
        super(props);
        this.state = {
            time: 0,
            isRunning: false,
        };
    }

    formatTime = (totalSeconds: number): string => {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        const pad = (num: number) => String(num).padStart(2, '0');
        return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
    };

    handleStart = () => {
        if (this.state.isRunning) return;

        this.setState({ isRunning: true });

        this.timeId = setInterval(() => {
            this.setState(prevState => ({
                time: prevState.time + 1
            }));
        }, 1000);
    };

    handlePause = () => {
        if (this.timeId) {
            clearInterval(this.timeId);
            this.timeId = null;
        }
        this.setState({ isRunning: false });
    };

    handleReset = () => {
        if (this.timeId) {
            clearInterval(this.timeId);
            this.timeId = null;
        }
        this.setState({ time: 0, isRunning: false });
    };

    componentWillUnmount() {
        if (this.timeId) {
            clearInterval(this.timeId);
        }
    }

    render() {
        const { time, isRunning } = this.state;

        return (
            <div className="timer-container">
                <div className="timer-header">
                    <h1 className="timer-title">Đồng Hồ Đếm Thời Gian</h1>
                </div>

                <div className="mode-selector">
                    <button className="mode-btn active">Bấm Giờ</button>
                </div>

                <div className="time-display">{this.formatTime(time)}</div>

                <div className="progress-bar">
                    <div className="progress-fill" />
                </div>

                <div className="controls">
                    {!isRunning && (
                        <button onClick={this.handleStart} className="control-btn start-btn">
                            Bắt Đầu
                        </button>
                    )}

                    {isRunning && (
                        <button onClick={this.handlePause} className="control-btn pause-btn">
                            Tạm Dừng
                        </button>
                    )}

                    <button onClick={this.handleReset} className="control-btn reset-btn">
                        Đặt Lại
                    </button>
                </div>

                <div className="status-message" />
            </div>
        );
    }
}
