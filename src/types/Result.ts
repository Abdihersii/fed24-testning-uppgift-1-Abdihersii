type ErrorResult = {
	success: false;
	error: string;
}

type SuccessResult = {
	success: true;
}

export type Result = ErrorResult | SuccessResult;
