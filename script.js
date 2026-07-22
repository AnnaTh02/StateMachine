const STATES = {
    IDLE: 'idle',
    SUBMITTING: 'submitting',
    SUCCESS: 'success',
    ERROR: 'error'
}; 

const EVENTS = {
    SUBMIT: 'Submit',
    SUCCESS: 'Success',
    ERROR: 'Error',
    RETRY: 'Retry'
};

class FromStateMachine{
    
    constructor(){
        this.state = STATES.IDLE;
    }

    transition(event){
        const currentState = this.state;

        if(currentState == STATES.IDLE && event == EVENTS.SUBMIT){
            this.state = STATES.SUBMITTING;
            return true; 
        }

        if(currentState == STATES.SUBMITTING && event == EVENTS.SUCCESS){
            this.state = STATES.SUCCESS;
            return true; 
        }

        if(currentState == STATES.SUBMITTING && event == EVENTS.ERROR){
            this.state = STATES.ERROR;
            return true;
        }

        if(currentState == STATES.ERROR && event == EVENTS.RETRY){
            this.state = STATES.SUBMITTING; 
            return true; 
        }

        console.warn(`Invalid transition: ${event} in state ${currentState}`);
        return false; 
    }

    getState(){
        return this.state;
    }
}

const formMachine = new FromStateMachine();

console.log(formMachine.getState()); // 'idle'

formMachine.transition(EVENTS.SUBMIT);
console.log(formMachine.getState()); // 'submitting'

formMachine.transition(EVENTS.SUCCESS);
console.log(formMachine.getState()) // 'success'



