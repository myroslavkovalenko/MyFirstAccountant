import { Component } from 'react';
import '../App.css'

class MyAccountant extends Component {
    constructor(props) {
        super(props)
        this.state = {
            day: 0,
            month: 0,
            year: 0,
            inputValueJanuary: '',
            inputValueFebruary: '',
            inputValueMarch: '',
            inputValueApril: '',
            inputValueMay: '',
            inputValueJune: '',
            inputValueJuly: '',
            inputValueAugust: '',
            inputValueSeptember: '',
            inputValueOctober: '',
            inputValueNovember: '',
            inputValueDecember: '',
            january: 0,
            february: 0,
            march: 0,
            april: 0,
            may: 0,
            june: 0,
            july: 0,
            august: 0,
            september: 0,
            october: 0,
            november: 0,
            december: 0,
            inputValueJanuaryExpense: '',
            inputValueFebruaryExpense: '',
            inputValueMarchExpense: '',
            inputValueAprilExpense: '',
            inputValueMayExpense: '',
            inputValueJuneExpense: '',
            inputValueJulyExpense: '',
            inputValueAugustExpense: '',
            inputValueSeptemberExpense: '',
            inputValueOctoberExpense: '',
            inputValueNovemberExpense: '',
            inputValueDecemberExpense: '',
            januaryExpense: 0,
            februaryExpense: 0,
            marchExpense: 0,
            aprilExpense: 0,
            mayExpense: 0,
            juneExpense: 0,
            julyExpense: 0,
            augustExpense: 0,
            septemberExpense: 0,
            octoberExpense: 0,
            novemberExpense: 0,
            decemberExpense: 0,
        }
    }

    // Общий обработчик для всех месяцев
    handleInputChange = (month) => (e) => {
        this.setState({
            [`inputValue${month}`]: e.target.value
        })
    }

    // Общий обработчик для добавления значения
    addMonthValue = (month) => () => {
        const value = parseFloat(this.state[`inputValue${month}`]);
        if (!isNaN(value)) {
            this.setState({
                [month.toLowerCase()]: value,
                [`inputValue${month}`]: ''
            });
        }
    }

    // Общий обработчик для всех месяцев
    handleInputChangeExpense = (month) => (e) => {
        this.setState({
            [`inputValue${month}Expense`]: e.target.value
        })
    }

    // Общий обработчик для добавления значения
    // Исправленный обработчик для расходов
addMonthValueExpense = (month) => () => {
    const value = parseFloat(this.state[`inputValue${month}Expense`]);
    if (!isNaN(value)) {
        this.setState({
            [`${month.toLowerCase()}Expense`]: value, // ✅ Правильное имя свойства
            [`inputValue${month}Expense`]: ''
        });
    }
}

    calculateTotal = () => {
        const {
            january, february, march, april, may, june,
            july, august, september, october, november, december
        } = this.state;

        return (january || 0) + (february || 0) + (march || 0) +
            (april || 0) + (may || 0) + (june || 0) +
            (july || 0) + (august || 0) + (september || 0) +
            (october || 0) + (november || 0) + (december || 0);
    };

    calculateTotalExpense = () => {
        const {
            januaryExpense, februaryExpense, marchExpense, aprilExpense, mayExpense, juneExpense,
            julyExpense, augustExpense, septemberExpense, octoberExpense, novemberExpense, decemberExpense
        } = this.state;

        return (januaryExpense || 0) + (februaryExpense || 0) + (marchExpense || 0) +
            (aprilExpense || 0) + (mayExpense || 0) + (juneExpense || 0) +
            (julyExpense || 0) + (augustExpense || 0) + (septemberExpense || 0) +
            (octoberExpense || 0) + (novemberExpense || 0) + (decemberExpense || 0);
    };

    combinedCalculateTotal = () => {
        return this.calculateTotal() - this.calculateTotalExpense()
    }

    render() {
        return (
            <>
                <div className='contain'>
                    <span>Залишок: {this.combinedCalculateTotal()}</span>
                    <div className='contain'>
                        <div className='contain__text'>
                            <span>Зарплатня </span>
                            <span>Загальна сума: {this.calculateTotal()}</span>
                            <div>
                                <p>Січень {this.state.january}</p>
                                <input
                                    type='number'
                                    value={this.state.inputValueJanuary}
                                    onChange={this.handleInputChange('January')}
                                    placeholder='Введіть зпробітню плату'
                                />
                                <button onClick={this.addMonthValue('January')}>Додати</button>
                            </div>
                            <div>
                                <p>Лютий {this.state.february}</p>
                                <input
                                    type='number'
                                    value={this.state.inputValueFebruary}
                                    onChange={this.handleInputChange('February')}
                                    placeholder='Введіть зпробітню плату'
                                />
                                <button onClick={this.addMonthValue('February')}>Додати</button>
                            </div>
                            <div>
                                <p>Березень {this.state.march}</p>
                                <input
                                    type='number'
                                    value={this.state.inputValueMarch}
                                    onChange={this.handleInputChange('March')}
                                    placeholder='Введіть зпробітню плату'
                                />
                                <button onClick={this.addMonthValue('March')}>Додати</button>
                            </div>
                            <div>
                                <p>Квітень {this.state.april}</p>
                                <input
                                    type='number'
                                    value={this.state.inputValueApril}
                                    onChange={this.handleInputChange('April')}
                                    placeholder='Введіть зпробітню плату'
                                />
                                <button onClick={this.addMonthValue('April')}>Додати</button>
                            </div>
                            <div>
                                <p>Травень {this.state.may}</p>
                                <input
                                    type='number'
                                    value={this.state.inputValueMay}
                                    onChange={this.handleInputChange('May')}
                                    placeholder='Введіть зпробітню плату'
                                />
                                <button onClick={this.addMonthValue('May')}>Додати</button>
                            </div>
                            <div>
                                <p>Червень {this.state.jun}</p>
                                <input
                                    type='number'
                                    value={this.state.inputValueJune}
                                    onChange={this.handleInputChange('Junt')}
                                    placeholder='Введіть зпробітню плату'
                                />
                                <button onClick={this.addMonthValue('Junt')}>Додати</button>
                            </div>
                            <div>
                                <p>Липень {this.state.july}</p>
                                <input
                                    type='number'
                                    value={this.state.inputValueJuly}
                                    onChange={this.handleInputChange('July')}
                                    placeholder='Введіть зпробітню плату'
                                />
                                <button onClick={this.addMonthValue('July')}>Додати</button>
                            </div>
                            <div>
                                <p>Серпень {this.state.august}</p>
                                <input
                                    type='number'
                                    value={this.state.inputValueAugust}
                                    onChange={this.handleInputChange('August')}
                                    placeholder='Введіть зпробітню плату'
                                />
                                <button onClick={this.addMonthValue('August')}>Додати</button>
                            </div>
                            <div>
                                <p>Вересень {this.state.september}</p>
                                <input
                                    type='number'
                                    value={this.state.inputValueSeptember}
                                    onChange={this.handleInputChange('September')}
                                    placeholder='Введіть зпробітню плату'
                                />
                                <button onClick={this.addMonthValue('September')}>Додати</button>
                            </div>
                            <div>
                                <p>Жовтень {this.state.october}</p>
                                <input
                                    type='number'
                                    value={this.state.inputValueOctober}
                                    onChange={this.handleInputChange('October')}
                                    placeholder='Введіть зпробітню плату'
                                />
                                <button onClick={this.addMonthValue('October')}>Додати</button>
                            </div>
                            <div>
                                <p>Листопад {this.state.november}</p>
                                <input
                                    type='number'
                                    value={this.state.inputValueNovember}
                                    onChange={this.handleInputChange('November')}
                                    placeholder='Введіть зпробітню плату'
                                />
                                <button onClick={this.addMonthValue('November')}>Додати</button>
                            </div>
                            <div>
                                <p>Грудень {this.state.december}</p>
                                <input
                                    type='number'
                                    value={this.state.inputValueDecember}
                                    onChange={this.handleInputChange('December')}
                                    placeholder='Введіть зпробітню плату'
                                />
                                <button onClick={this.addMonthValue('December')}>Додати</button>
                            </div>
                        </div>
                        <div>
                            <div className='contain__text'>
                                <span>Загальна сума Видатків: {this.calculateTotalExpense()}</span>
                                <div>
                                    <p>Січень {this.state.januaryExpense}</p>
                                    <input
                                        type='number'
                                        value={this.state.inputValueJanuaryExpense}
                                        onChange={this.handleInputChangeExpense('January')}
                                        placeholder='Введіть видатки'
                                    />
                                    <button onClick={this.addMonthValueExpense('January')}>Додати</button>
                                </div>
                                <div>
                                    <p>Лютий {this.state.februaryExpense}</p>
                                    <input
                                        type='number'
                                        value={this.state.inputValueFebruaryExpense}
                                        onChange={this.handleInputChangeExpense('February')}
                                        placeholder='Введіть видаткиу'
                                    />
                                    <button onClick={this.addMonthValueExpense('February')}>Додати</button>
                                </div>
                                <div>
                                    <p>Березень {this.state.marchExpense}</p>
                                    <input
                                        type='number'
                                        value={this.state.inputValueMarchExpense}
                                        onChange={this.handleInputChangeExpense('March')}
                                        placeholder='Введіть видатки'
                                    />
                                    <button onClick={this.addMonthValueExpense('March')}>Додати</button>
                                </div>
                                <div>
                                    <p>Квітень {this.state.aprilExpense}</p>
                                    <input
                                        type='number'
                                        value={this.state.inputValueAprilExpense}
                                        onChange={this.handleInputChangeExpense('April')}
                                        placeholder='Введіть видатки'
                                    />
                                    <button onClick={this.addMonthValueExpense('April')}>Додати</button>
                                </div>
                                <div>
                                    <p>Травень {this.state.mayExpense}</p>
                                    <input
                                        type='number'
                                        value={this.state.inputValueMayExpense}
                                        onChange={this.handleInputChangeExpense('May')}
                                        placeholder='Введіть видатки'
                                    />
                                    <button onClick={this.addMonthValueExpense('May')}>Додати</button>
                                </div>
                                <div>
                                    <p>Червень {this.state.juneExpense}</p>
                                    <input
                                        type='number'
                                        value={this.state.inputValueJuneExpense}
                                        onChange={this.handleInputChangeExpense('June')}
                                        placeholder='Введіть видатки'
                                    />
                                    <button onClick={this.addMonthValueExpense('June')}>Додати</button>
                                </div>
                                <div>
                                    <p>Липень {this.state.julyExpense}</p>
                                    <input
                                        type='number'
                                        value={this.state.inputValueJulyExpense}
                                        onChange={this.handleInputChangeExpense('July')}
                                        placeholder='Введіть видатки'
                                    />
                                    <button onClick={this.addMonthValueExpense('July')}>Додати</button>
                                </div>
                                <div>
                                    <p>Серпень {this.state.augustExpense}</p>
                                    <input
                                        type='number'
                                        value={this.state.inputValueAugustExpense}
                                        onChange={this.handleInputChangeExpense('August')}
                                        placeholder='Введіть видатки'
                                    />
                                    <button onClick={this.addMonthValueExpense('August')}>Додати</button>
                                </div>
                                <div>
                                    <p>Вересень {this.state.septemberExpense}</p>
                                    <input
                                        type='number'
                                        value={this.state.inputValueSeptembeExpenser}
                                        onChange={this.handleInputChangeExpense('September')}
                                        placeholder='Введіть видатки'
                                    />
                                    <button onClick={this.addMonthValueExpense('September')}>Додати</button>
                                </div>
                                <div>
                                    <p>Жовтень {this.state.octoberExpense}</p>
                                    <input
                                        type='number'
                                        value={this.state.inputValueOctoberExpense}
                                        onChange={this.handleInputChangeExpense('October')}
                                        placeholder='Введіть видатки'
                                    />
                                    <button onClick={this.addMonthValueExpense('October')}>Додати</button>
                                </div>
                                <div>
                                    <p>Листопад {this.state.novemberExpense}</p>
                                    <input
                                        type='number'
                                        value={this.state.inputValueNovemberExpense}
                                        onChange={this.handleInputChangeExpense('November')}
                                        placeholder='Введіть видатки'
                                    />
                                    <button onClick={this.addMonthValueExpense('November')}>Додати</button>
                                </div>
                                <div>
                                    <p>Грудень {this.state.decemberExpense}</p>
                                    <input
                                        type='number'
                                        value={this.state.inputValueDecemberExpense}
                                        onChange={this.handleInputChangeExpense('December')}
                                        placeholder='Введіть зпробітню плату'
                                    />
                                    <button onClick={this.addMonthValueExpense('December')}>Додати</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                </div>
            </>
        )
    }

}

export default MyAccountant;