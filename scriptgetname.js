outlets=1;
function bang()
{
    if(this.patcher.box){
        outlet(0, this.patcher.box.varname);
    }
}

function anything()
{
	var a = arrayfromargs(messagename, arguments);
	this.patcher.box.varname = a[0];
    bang();
}